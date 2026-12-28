import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import { Language, LocalizedText, tr } from '../../data/portfolioData';

type ArtId = 'heart' | 'invader' | 'star' | 'flower';

const GRID = 12;
const CELL = 28;
const CANVAS_PX = GRID * CELL;

const ART_PALETTES: Record<number, string> = {
  0: '',
  1: '#EF4444', // Red / Coral
  2: '#F97316', // Orange
  3: '#10B981', // Emerald
  4: '#38BDF8', // Sky
};

// 12x12 pixel art matrices
const ART_PRESETS: Record<ArtId, { label: LocalizedText; grid: number[][] }> = {
  heart: {
    label: { fr: 'Cœur Pixel', en: 'Pixel Heart', ar: 'قلب بكسل' },
    grid: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0],
      [0, 1, 2, 1, 1, 0, 0, 1, 1, 1, 1, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  invader: {
    label: { fr: 'Arcade Bot', en: 'Arcade Bot', ar: 'روبوت أركيد' },
    grid: [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 3, 0, 0, 0, 0, 0, 0, 3, 0, 0],
      [0, 0, 0, 3, 0, 0, 0, 0, 3, 0, 0, 0],
      [0, 0, 3, 3, 3, 3, 3, 3, 3, 3, 0, 0],
      [0, 3, 3, 2, 3, 3, 3, 3, 2, 3, 3, 0],
      [0, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 0],
      [0, 3, 0, 3, 3, 3, 3, 3, 3, 0, 3, 0],
      [0, 3, 0, 3, 0, 0, 0, 0, 3, 0, 3, 0],
      [0, 0, 0, 0, 3, 3, 3, 3, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  star: {
    label: { fr: 'Étoile Dorée', en: 'Golden Star', ar: 'نجمة ذهبية' },
    grid: [
      [0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 2, 2, 2, 2, 0, 0, 0, 0],
      [0, 2, 2, 2, 2, 4, 4, 2, 2, 2, 2, 0],
      [0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0],
      [0, 0, 0, 2, 2, 2, 2, 2, 2, 0, 0, 0],
      [0, 0, 0, 2, 2, 2, 2, 2, 2, 0, 0, 0],
      [0, 0, 2, 2, 2, 0, 0, 2, 2, 2, 0, 0],
      [0, 2, 2, 0, 0, 0, 0, 0, 0, 2, 2, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
  flower: {
    label: { fr: 'Fleur Hibiscus', en: 'Hibiscus Flower', ar: 'زهرة الكركديه' },
    grid: [
      [0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 1, 1, 1, 0, 2, 2, 0, 1, 1, 1, 0],
      [0, 1, 1, 0, 2, 2, 2, 2, 0, 1, 1, 0],
      [0, 1, 1, 1, 0, 2, 2, 0, 1, 1, 1, 0],
      [0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0],
      [0, 0, 0, 3, 3, 3, 3, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 3, 3, 3, 3, 0, 0, 0],
      [0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    ],
  },
};

interface Coord {
  x: number;
  y: number;
}

export const PixelEaterSandbox: React.FC<{ lang: Language }> = ({ lang }) => {
  const [preset, setPreset] = useState<ArtId>('heart');
  const [running, setRunning] = useState(true);
  const [collectedCount, setCollectedCount] = useState(0);
  const [totalTargets, setTotalTargets] = useState(0);
  const [completed, setCompleted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snakeRef = useRef<Coord[]>([{ x: 0, y: 0 }, { x: 0, y: 0 }]);
  const dirRef = useRef<Coord>({ x: 1, y: 0 });
  const nextDirRef = useRef<Coord>({ x: 1, y: 0 });
  const collectedSetRef = useRef<Set<string>>(new Set());

  const initArt = useCallback((artId: ArtId) => {
    const matrix = ART_PRESETS[artId].grid;
    let total = 0;
    for (let y = 0; y < GRID; y++) {
      for (let x = 0; x < GRID; x++) {
        if (matrix[y][x] !== 0) total++;
      }
    }
    snakeRef.current = [
      { x: 1, y: 0 },
      { x: 0, y: 0 },
    ];
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    collectedSetRef.current = new Set();
    setTotalTargets(total);
    setCollectedCount(0);
    setCompleted(false);
    setRunning(true);
  }, []);

  useEffect(() => {
    initArt(preset);
  }, [preset, initArt]);

  const setDirection = useCallback((dx: number, dy: number) => {
    const cur = dirRef.current;
    if (cur.x === -dx && cur.y === -dy) return;
    nextDirRef.current = { x: dx, y: dy };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, [number, number]> = {
        ArrowUp: [0, -1],
        w: [0, -1],
        ArrowDown: [0, 1],
        s: [0, 1],
        ArrowLeft: [-1, 0],
        a: [-1, 0],
        ArrowRight: [1, 0],
        d: [1, 0],
      };
      const move = map[e.key];
      if (move) {
        e.preventDefault();
        setDirection(move[0], move[1]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setDirection]);

  useEffect(() => {
    const draw = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const matrix = ART_PRESETS[preset].grid;
      ctx.fillStyle = '#09090B';
      ctx.fillRect(0, 0, CANVAS_PX, CANVAS_PX);

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= GRID; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL, 0);
        ctx.lineTo(i * CELL, CANVAS_PX);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * CELL);
        ctx.lineTo(CANVAS_PX, i * CELL);
        ctx.stroke();
      }

      // Draw uncollected target pixels as dim outlines, collected as solid bright pixels
      for (let y = 0; y < GRID; y++) {
        for (let x = 0; x < GRID; x++) {
          const colorId = matrix[y][x];
          if (!colorId) continue;
          const color = ART_PALETTES[colorId];
          const isCollected = collectedSetRef.current.has(`${x},${y}`);
          if (isCollected) {
            ctx.fillStyle = color;
            ctx.fillRect(x * CELL + 2, y * CELL + 2, CELL - 4, CELL - 4);
          } else {
            ctx.fillStyle = `${color}44`;
            ctx.fillRect(x * CELL + 6, y * CELL + 6, CELL - 12, CELL - 12);
            ctx.strokeStyle = color;
            ctx.strokeRect(x * CELL + 5, y * CELL + 5, CELL - 10, CELL - 10);
          }
        }
      }

      // Draw Snake
      snakeRef.current.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? '#FFFFFF' : '#D4D4D8';
        ctx.fillRect(seg.x * CELL + 4, seg.y * CELL + 4, CELL - 8, CELL - 8);
      });
    };

    draw();
    if (!running || completed) return;

    const timer = setInterval(() => {
      dirRef.current = nextDirRef.current;
      const snake = snakeRef.current;
      // Wrap smoothly at edges so players focus on collecting the pixel art without wall frustration
      const head = {
        x: (snake[0].x + dirRef.current.x + GRID) % GRID,
        y: (snake[0].y + dirRef.current.y + GRID) % GRID,
      };

      const matrix = ART_PRESETS[preset].grid;
      const key = `${head.x},${head.y}`;
      let ate = false;
      if (matrix[head.y][head.x] !== 0 && !collectedSetRef.current.has(key)) {
        collectedSetRef.current.add(key);
        ate = true;
        const count = collectedSetRef.current.size;
        setCollectedCount(count);
        if (count >= totalTargets && totalTargets > 0) {
          setCompleted(true);
          setRunning(false);
        }
      }

      const nextSnake = [head, ...snake];
      if (!ate || nextSnake.length > 8) {
        nextSnake.pop();
      }
      snakeRef.current = nextSnake;
      draw();
    }, 145);

    return () => clearInterval(timer);
  }, [preset, running, completed, totalTargets]);

  const pct = totalTargets > 0 ? Math.round((collectedCount / totalTargets) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
          {(Object.keys(ART_PRESETS) as ArtId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setPreset(id)}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                preset === id
                  ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-950 dark:text-zinc-100'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {ART_PRESETS[id].label[lang]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            disabled={completed}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running
              ? tr(lang, 'Pause', 'Pause', 'إيقاف مؤقت')
              : tr(lang, 'Reprendre', 'Resume', 'متابعة')}
          </button>
          <button
            type="button"
            onClick={() => initArt(preset)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-orange-400 px-3 py-1.5 text-sm font-semibold text-zinc-950 hover:bg-orange-300"
          >
            <RotateCcw className="h-4 w-4" />
            {tr(lang, 'Recommencer', 'Restart', 'إعادة')}
          </button>
        </div>
      </div>

      <div className="font-mono-tabular flex flex-wrap items-center justify-between gap-4 border-y border-zinc-200 py-3 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        <span>
          {tr(lang, 'Pixels capturés', 'Captured Pixels', 'البكسل المجمّعة')}:{' '}
          <strong className="text-zinc-900 dark:text-zinc-100">
            {collectedCount}/{totalTargets}
          </strong>
        </span>
        <span>
          {tr(lang, 'Progression', 'Completion', 'نسبة الإنجاز')}:{' '}
          <strong className="text-orange-600 dark:text-orange-400">{pct}%</strong>
        </span>
      </div>

      {completed && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm">
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            {tr(
              lang,
              'Toile pixelisée complétée à 100 % ! Essayez un autre modèle.',
              'Pixel mosaic 100% reconstructed! Try another artwork.',
              'اكتملت اللوحة بنسبة 100%! جرّب تصميماً آخر.'
            )}
          </span>
          <button
            type="button"
            onClick={() => initArt(preset)}
            className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
          >
            {tr(lang, 'Rejouer', 'Replay', 'العب مجدداً')}
          </button>
        </div>
      )}

      <div className="grid items-center gap-8 md:grid-cols-12">
        <div className="flex flex-col items-center md:col-span-7">
          <canvas
            ref={canvasRef}
            width={CANVAS_PX}
            height={CANVAS_PX}
            className="w-full max-w-[336px] rounded-xl border border-zinc-300 dark:border-zinc-700"
          />
          <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
            {tr(
              lang,
              'Déplacez le curseur avec les flèches (les bords traversent l’écran).',
              'Navigate using arrow keys or WASD (screen edges wrap around).',
              'تحرّك باستخدام الأسهم أو WASD (الحواف متصلة).'
            )}
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 md:col-span-5">
          {/* Reference Artwork Preview */}
          <div className="rounded-xl border border-zinc-200 p-4 text-center dark:border-zinc-800">
            <div className="mb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
              {tr(lang, 'Modèle cible', 'Reference Mosaic', 'النموذج المطلوب')}
            </div>
            <div className="grid grid-cols-12 gap-0.5 rounded bg-zinc-950 p-2">
              {ART_PRESETS[preset].grid.flatMap((row, y) =>
                row.map((val, x) => (
                  <div
                    key={`${x}-${y}`}
                    style={{ backgroundColor: val ? ART_PALETTES[val] : '#18181B' }}
                    className="h-2.5 w-2.5 rounded-[1px]"
                  />
                ))
              )}
            </div>
          </div>

          {/* Touch D-pad */}
          <div className="grid grid-cols-3 gap-2">
            <div />
            <button
              type="button"
              onClick={() => setDirection(0, -1)}
              aria-label="Up"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
            <div />
            <button
              type="button"
              onClick={() => setDirection(-1, 0)}
              aria-label="Left"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setDirection(0, 1)}
              aria-label="Down"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <ArrowDown className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setDirection(1, 0)}
              aria-label="Right"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
