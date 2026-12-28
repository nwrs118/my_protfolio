import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Layers, Pause, Play, RotateCcw } from 'lucide-react';
import { Language, LocalizedText, tr } from '../data/portfolioData';

type StackNodeId = 'angular' | 'express' | 'mongodb' | 'java' | 'uml';

interface StackNodeInfo {
  id: StackNodeId;
  label: string;
  colorHex: number;
  accentCss: string;
  role: LocalizedText;
}

const STACK_NODES: StackNodeInfo[] = [
  {
    id: 'angular',
    label: 'Angular',
    colorHex: 0xdd0031,
    accentCss: '#DD0031',
    role: {
      fr: 'Interface Front-End modulaire & TypeScript',
      en: 'Modular Front-End Architecture & TypeScript',
      ar: 'واجهات أمامية معيارية باستخدام TypeScript',
    },
  },
  {
    id: 'express',
    label: 'Express.js',
    colorHex: 0xf97316,
    accentCss: '#F97316',
    role: {
      fr: 'API REST & services serveur Node.js',
      en: 'REST APIs & Node.js Server Services',
      ar: 'واجهات REST API وخدمات خادم Node.js',
    },
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    colorHex: 0x10b981,
    accentCss: '#10B981',
    role: {
      fr: 'Base de données NoSQL orientée documents',
      en: 'Document-Oriented NoSQL Data Store',
      ar: 'قاعدة بيانات NoSQL قائمة على المستندات',
    },
  },
  {
    id: 'java',
    label: 'Java',
    colorHex: 0xf97316,
    accentCss: '#F97316',
    role: {
      fr: 'Programmation Orientée Objet & logique métier',
      en: 'Object-Oriented Programming & Core Logic',
      ar: 'البرمجة كائنية التوجه والمنطق الأساسي للتطبيق',
    },
  },
  {
    id: 'uml',
    label: 'UML',
    colorHex: 0x38bdf8,
    accentCss: '#38BDF8',
    role: {
      fr: 'Modélisation des Systèmes d’Information',
      en: 'Information Systems Modeling & Design',
      ar: 'نمذجة وتصميم أنظمة المعلومات',
    },
  },
];

// Reusable math vectors outside render loop to avoid per-frame GC
const _tmpVec = new THREE.Vector3();
const _tmpObj = new THREE.Object3D();

function createFloorGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#09090B';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle architectural grid
  ctx.strokeStyle = 'rgba(249, 115, 22, 0.14)';
  ctx.lineWidth = 1;
  const step = 32;
  for (let i = 0; i <= 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Concentric technical ring
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(256, 256, 200, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,0,0,0.72)');
  grad.addColorStop(0.55, 'rgba(0,0,0,0.28)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const ThreeSystemsScene: React.FC<{ lang: Language }> = ({ lang }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<StackNodeId>('uml');
  const [exploded, setExploded] = useState(false);
  const [autoSpin, setAutoSpin] = useState(true);
  const [dockOpen, setDockOpen] = useState(true);
  const [webglReady, setWebglReady] = useState(true);

  const selectedRef = useRef<StackNodeId>(selectedNode);
  const explodedRef = useRef<boolean>(exploded);
  const autoSpinRef = useRef<boolean>(autoSpin);
  const resetSignalRef = useRef<number>(0);

  useEffect(() => {
    selectedRef.current = selectedNode;
  }, [selectedNode]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software WebGL detection
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 460;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09090b);
    scene.fog = new THREE.FogExp2(0x09090b, 0.065);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(4.8, 3.1, 5.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 10;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.target.set(0, 1.35, 0);
    controls.update();

    // 2. Balanced 3-Point Studio Lighting + Warm/Cool Contrast
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x18181b, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
    keyLight.position.set(5, 8, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      const d = 4;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xf97316, 4.0, 14, 1.8);
    rimLight.position.set(-4, 3.5, -3.5);
    scene.add(rimLight);

    // Track disposables cleanly
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // 3. Ground Plane & Contact Shadow
    const floorTex = createFloorGridTexture();
    floorTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    textures.push(floorTex);

    const floorGeo = trackGeo(new THREE.CircleGeometry(9, 64));
    const floorMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: floorTex,
        roughness: 0.75,
        metalness: 0.25,
      })
    );
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.receiveShadow = !isSoftwareGl;
    scene.add(floorMesh);

    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowPlane = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(3.8, 3.8)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.65,
        })
      )
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.02;
    scene.add(shadowPlane);

    // 4. Composite Multi-Part Procedural Architecture Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Part A: Anodized Stepped Pedestal Base (flush on Y=0)
    const baseProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(1.42, 0),
      new THREE.Vector2(1.42, 0.08),
      new THREE.Vector2(1.22, 0.18),
      new THREE.Vector2(0.85, 0.18),
      new THREE.Vector2(0.85, 0.24),
      new THREE.Vector2(0, 0.24),
    ];
    const baseGeo = trackGeo(new THREE.LatheGeometry(baseProfile, 48));
    baseGeo.computeTangents();
    const baseMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x18181b,
        metalness: 0.82,
        roughness: 0.36,
      })
    );
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.castShadow = !isSoftwareGl;
    baseMesh.receiveShadow = !isSoftwareGl;
    rootGroup.add(baseMesh);

    // Part B: Brushed Gold Calibration Ring
    const trimRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.18, 0.024, 16, 64)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xf97316,
          metalness: 0.95,
          roughness: 0.16,
          anisotropy: 0.8,
        })
      )
    );
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = 0.19;
    rootGroup.add(trimRing);

    // Part C: Central Column Support
    const pillar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.11, 0.22, 0.9, 24)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x27272a,
          metalness: 0.78,
          roughness: 0.32,
        })
      )
    );
    pillar.position.y = 0.68;
    rootGroup.add(pillar);

    // Part D: Explodable Core Architecture Assembly
    const coreAssembly = new THREE.Group();
    coreAssembly.position.y = 1.65;
    rootGroup.add(coreAssembly);

    const innerCrystal = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.46, 0)),
      trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xf97316,
          metalness: 0.92,
          roughness: 0.14,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
        })
      )
    );
    innerCrystal.castShadow = !isSoftwareGl;
    coreAssembly.add(innerCrystal);

    const outerCage = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.72, 1)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xe4e4e7,
          wireframe: true,
          metalness: 0.5,
          roughness: 0.4,
        })
      )
    );
    coreAssembly.add(outerCage);

    // Part E: Three Orthogonal System Rings
    const ringConfigs = [
      { radius: 1.35, tiltX: Math.PI * 0.36, tiltZ: 0.2, color: 0xf97316 },
      { radius: 1.62, tiltX: -Math.PI * 0.28, tiltZ: -0.45, color: 0x71717a },
      { radius: 1.88, tiltX: Math.PI * 0.12, tiltZ: 0.68, color: 0xd4d4d8 },
    ];
    const orbitRings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const ring = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(cfg.radius, 0.016, 12, 80)),
        trackMat(
          new THREE.MeshStandardMaterial({
            color: cfg.color,
            metalness: 0.85,
            roughness: 0.28,
          })
        )
      );
      ring.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      coreAssembly.add(ring);
      orbitRings.push(ring);
    });

    // Part F: 5 Interactive Stack Nodes (Angular, Express.js, MongoDB, Java, UML)
    const nodeMeshes: { id: StackNodeId; group: THREE.Group; core: THREE.Mesh; collar: THREE.Mesh }[] = [];
    const clickableMeshes: THREE.Object3D[] = [];

    STACK_NODES.forEach((nodeInfo, idx) => {
      const nGroup = new THREE.Group();
      const angle = (idx / STACK_NODES.length) * Math.PI * 2;
      const radius = 1.68;
      nGroup.position.set(Math.cos(angle) * radius, Math.sin(idx * 1.4) * 0.35, Math.sin(angle) * radius);

      const coreMesh = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.18, 0)),
        trackMat(
          new THREE.MeshStandardMaterial({
            color: nodeInfo.colorHex,
            emissive: nodeInfo.colorHex,
            emissiveIntensity: 0.28,
            metalness: 0.45,
            roughness: 0.25,
          })
        )
      );
      coreMesh.userData.stackId = nodeInfo.id;
      coreMesh.layers.enable(1);

      const collarMesh = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.25, 0.014, 10, 32)),
        trackMat(
          new THREE.MeshStandardMaterial({
            color: 0xffffff,
            metalness: 0.9,
            roughness: 0.2,
          })
        )
      );
      collarMesh.rotation.x = Math.PI / 2;

      nGroup.add(coreMesh);
      nGroup.add(collarMesh);
      coreAssembly.add(nGroup);

      nodeMeshes.push({ id: nodeInfo.id, group: nGroup, core: coreMesh, collar: collarMesh });
      clickableMeshes.push(coreMesh);
    });

    // Part G: Instanced Data Field Particles (54 points)
    const PARTICLE_COUNT = 54;
    const particleGeo = trackGeo(new THREE.BoxGeometry(0.032, 0.032, 0.032));
    const particleMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf97316,
        metalness: 0.7,
        roughness: 0.3,
      })
    );
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, PARTICLE_COUNT);
    particles.frustumCulled = false;

    const particleSeeds = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      angle: (i / PARTICLE_COUNT) * Math.PI * 2,
      radius: 2.0 + (i % 5) * 0.24,
      yOffset: ((i % 7) - 3) * 0.26,
      speed: 0.18 + (i % 4) * 0.06,
    }));
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycaster for node click
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointerNdc = new THREE.Vector2();

    const onPointerDown = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.stackId as StackNodeId | undefined;
        if (hitId) setSelectedNode(hitId);
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    // ResizeObserver for crisp layout transitions
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // 5. Paced Animation Loop with exponential damping
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let explodeMix = 0;
    let lastResetSeen = resetSignalRef.current;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (resetSignalRef.current !== lastResetSeen) {
        lastResetSeen = resetSignalRef.current;
        camera.position.set(4.8, 3.1, 5.6);
        controls.target.set(0, 1.35, 0);
        controls.update();
      }

      const targetExplode = explodedRef.current ? 1 : 0;
      explodeMix = THREE.MathUtils.damp(explodeMix, targetExplode, 5, delta);

      coreAssembly.position.y = 1.65 + explodeMix * 0.42;
      const spinRate = autoSpinRef.current ? 1 : 0.15;

      innerCrystal.rotation.y += delta * 0.45 * spinRate;
      innerCrystal.rotation.x += delta * 0.22 * spinRate;
      outerCage.rotation.y -= delta * 0.25 * spinRate;
      const cageScale = 1 + explodeMix * 0.45;
      outerCage.scale.setScalar(cageScale);

      orbitRings.forEach((ring, i) => {
        ring.rotation.z += delta * (0.18 + i * 0.08) * spinRate;
        ring.scale.setScalar(1 + explodeMix * (0.14 + i * 0.08));
      });

      nodeMeshes.forEach((n, idx) => {
        const isSelected = n.id === selectedRef.current;
        const baseAngle = (idx / nodeMeshes.length) * Math.PI * 2 + elapsed * 0.28 * spinRate;
        const radial = 1.68 + explodeMix * 0.55;
        n.group.position.set(
          Math.cos(baseAngle) * radial,
          Math.sin(elapsed * 1.3 + idx) * 0.22 + (isSelected ? 0.18 : 0),
          Math.sin(baseAngle) * radial
        );
        const targetScale = isSelected ? 1.38 : 1.0;
        const nextScale = THREE.MathUtils.damp(n.group.scale.x, targetScale, 8, delta);
        n.group.scale.setScalar(nextScale);
        n.core.rotation.y += delta * 1.1;
        n.collar.rotation.z += delta * 1.5;

        const mat = n.core.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = isSelected ? 0.85 : 0.25;
      });

      // Update instanced particles without allocating Vector3
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const s = particleSeeds[i];
        const a = s.angle + elapsed * s.speed * spinRate;
        const r = s.radius + explodeMix * 0.4;
        _tmpVec.set(Math.cos(a) * r, 1.65 + s.yOffset + Math.sin(elapsed + i) * 0.08, Math.sin(a) * r);
        _tmpObj.position.copy(_tmpVec);
        _tmpObj.rotation.set(a, elapsed * 0.5, 0);
        _tmpObj.updateMatrix();
        particles.setMatrixAt(i, _tmpObj.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activeInfo = STACK_NODES.find((n) => n.id === selectedNode)!;

  return (
    <section id="architecture-3d" className="mx-auto max-w-6xl px-6 pt-20 pb-8">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
            {tr(lang, 'Modélisation Three.js Interactive', 'Interactive Three.js Engine', 'محرك Three.js تفاعلي')}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
            {tr(lang, 'Architecture Systèmes en 3D', '3D Systems Architecture', 'هندسة الأنظمة ثلاثية الأبعاد')}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {tr(
            lang,
            'Faites pivoter le modèle WebGL et cliquez sur les nœuds en orbite pour inspecter mon écosystème Angular, Express.js, MongoDB, Java & UML.',
            'Drag to orbit the WebGL assembly and select nodes to inspect my Angular, Express.js, MongoDB, Java & UML architecture.',
            'حرّك النموذج ثلاثي الأبعاد وانقر على العقد المدارية لاستعراض منظومة Angular وExpress.js وMongoDB وJava وUML.'
          )}
        </p>
      </div>

      <div className="relative h-[470px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-xl sm:h-[520px] dark:border-zinc-800">
        {webglReady ? (
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        ) : (
          <div className="flex h-full items-center justify-center p-8 text-sm text-zinc-400">
            {tr(
              lang,
              'Aperçu 3D WebGL indisponible dans ce navigateur.',
              'WebGL 3D viewport unavailable in this browser.',
              'عرض WebGL ثلاثي الأبعاد غير متاح في هذا المتصفح.'
            )}
          </div>
        )}

        {/* Top-Left Minimal Spec Badge (Solid RGBA — no backdrop-filter over WebGL) */}
        <div
          style={{ backgroundColor: 'rgba(9, 9, 11, 0.84)' }}
          className="pointer-events-none absolute left-4 top-4 max-w-xs rounded-xl border border-zinc-800 px-4 py-3 text-zinc-100"
        >
          <div className="flex items-center gap-2.5">
            <span
              style={{ backgroundColor: activeInfo.accentCss }}
              className="h-2.5 w-2.5 shrink-0 rounded-sm"
            />
            <span className="font-display text-sm font-bold">{activeInfo.label}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-zinc-300">{activeInfo.role[lang]}</p>
        </div>

        {/* Collapsible Bottom Control Dock (Zero Viewport Occlusion) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 flex flex-col items-center px-4">
          <button
            type="button"
            onClick={() => setDockOpen((v) => !v)}
            style={{ backgroundColor: 'rgba(24, 24, 27, 0.92)' }}
            className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-zinc-700 px-3 py-1 text-[11px] font-medium text-zinc-300 hover:text-white"
          >
            {dockOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
            {dockOpen
              ? tr(lang, 'Masquer les contrôles', 'Hide Controls', 'إخفاء التحكم')
              : tr(lang, 'Afficher les contrôles', 'Show Controls', 'إظهار التحكم')}
          </button>

          {dockOpen && (
            <div
              style={{ backgroundColor: 'rgba(9, 9, 11, 0.9)' }}
              className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-2 rounded-xl border border-zinc-800 px-3 py-2.5 shadow-lg"
            >
              {/* Stack Selector Buttons */}
              <div className="flex flex-wrap items-center gap-1">
                {STACK_NODES.map((node) => {
                  const active = node.id === selectedNode;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNode(node.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-orange-400 font-semibold text-zinc-950'
                          : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: active ? '#09090B' : node.accentCss }}
                        className="h-2 w-2 rounded-full"
                      />
                      {node.label}
                    </button>
                  );
                })}
              </div>

              <div className="hidden h-5 w-px bg-zinc-800 sm:block" />

              {/* Explode + Spin + Reset Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    exploded
                      ? 'border-orange-400 bg-orange-400/15 text-orange-300'
                      : 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  {tr(lang, 'Vue éclatée', 'Explode', 'عرض مفكك')}
                </button>
                <button
                  type="button"
                  onClick={() => setAutoSpin((v) => !v)}
                  aria-label={autoSpin ? 'Pause orbit' : 'Play orbit'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white"
                >
                  {autoSpin ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setExploded(false);
                    resetSignalRef.current += 1;
                  }}
                  aria-label={tr(lang, 'Réinitialiser la caméra', 'Reset camera', 'إعادة ضبط الكاميرا')}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-300 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
