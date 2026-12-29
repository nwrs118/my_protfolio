export type Language = 'fr' | 'en' | 'ar';

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export function tr<T>(lang: Language, fr: T, en: T, ar: T): T {
  if (lang === 'ar') return ar;
  if (lang === 'en') return en;
  return fr;
}

export type ProjectCategory = 'all' | 'github' | 'games' | 'productivity' | 'lab';

export type SandboxId =
  | 'memory'
  | 'snake'
  | 'tictactoe'
  | 'pomodoro'
  | 'pixeleater'
  | 'weblab';

export type ProjectThumbnailId = SandboxId | 'atmosphere' | 'evernote-ai' | 'airay-app';

export interface ProjectItem {
  id: ProjectThumbnailId;
  sandboxId?: SandboxId;
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: LocalizedText;
  livePending?: boolean;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  stack: string[];
  actionLabel: LocalizedText;
}

export interface ExperienceItem {
  period: LocalizedText;
  organization: string;
  role: LocalizedText;
  highlights: { fr: string[]; en: string[]; ar: string[] };
}

export interface SkillGroup {
  title: LocalizedText;
  items: { name: LocalizedText; level: number }[];
}

export const PROFILE = {
  brand: 'Neurova space',
  fullName: 'Nawress Boukaraya',
  email: 'boukarayanawress@gmail.com',
  phone: '+216 52 555 241',
  location: {
    fr: 'Tataouine, Tunisie',
    en: 'Tataouine, Tunisia',
    ar: 'تطاوين، تونس',
  },
  githubUrl: 'https://github.com/nwrs118',
  githubHandle: '@nwrs118',
  avatarPath: `${import.meta.env.BASE_URL}assets/aistudio/pro-picture_f9be97b2.jpg`,
  cvPath: `${import.meta.env.BASE_URL}assets/aistudio/boukarayanawress_cv_28fc10d9.pdf`,
  cvFileName: 'Nawress_Boukaraya_CV.pdf',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'atmosphere',
    githubUrl: 'https://github.com/nwrs118/atmosphere.',
    liveUrl: 'https://nwrs118.github.io/atmosphere./#etapes',
    liveLabel: { fr: 'Voir le site', en: 'Live Site', ar: 'معاينة الموقع' },
    category: 'github',
    featured: true,
    year: '2026',
    title: { fr: 'atmosphere.', en: 'atmosphere.', ar: 'atmosphere.' },
    subtitle: {
      fr: 'Application web d’agence créative immersive',
      en: 'Immersive Creative Agency Web App',
      ar: 'تطبيق ويب لوكالة إبداعية تفاعلية',
    },
    description: {
      fr: 'Mainframe est une application web de type agence créative immersive conçue en React et TypeScript, stylisée avec Tailwind CSS et propulsée par Vite.',
      en: 'Immersive creative agency web application engineered with React, TypeScript, Tailwind CSS, and modern Vite build tooling.',
      ar: 'تطبيق ويب تفاعلي على طراز وكالة إبداعية تم تطويره باستخدام React وTypeScript وتصميمه بـ Tailwind CSS وVite.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    actionLabel: { fr: 'Voir sur GitHub', en: 'View on GitHub', ar: 'عرض على GitHub' },
  },
  {
    id: 'memory',
    sandboxId: 'memory',
    category: 'games',
    featured: true,
    year: '2025',
    title: { fr: 'Memory Game', en: 'Memory Game', ar: 'لعبة الذاكرة' },
    subtitle: {
      fr: 'Jeu de mémoire cognitif 4×4 & 6×6',
      en: 'Cognitive Memory Game 4×4 & 6×6',
      ar: 'لعبة تطابق ذهنية بمستويين 4×4 و6×6',
    },
    description: {
      fr: 'Jeu de paires interactif avec deux niveaux de difficulté, chronomètre en direct, système d’étoiles, indices tactiques et sauvegarde locale du meilleur score.',
      en: 'Interactive card-matching game with two difficulty modes, live timer, star rating system, tactical hints, and local best-score persistence.',
      ar: 'لعبة تفاعلية لمطابقة البطاقات تضم مستويين للصعوبة، مؤقتاً مباشراً، نظام نجوم، تلميحات ذكية وحفظاً محلياً لأفضل نتيجة.',
    },
    stack: ['TypeScript', 'React', 'Logique de jeu', 'LocalStorage'],
    actionLabel: { fr: 'Jouer en direct', en: 'Play Live', ar: 'العب الآن' },
  },
  {
    id: 'evernote-ai',
    githubUrl: 'https://github.com/nwrs118/evernote-ai',
    livePending: true,
    liveLabel: { fr: 'Bientôt en ligne', en: 'Coming Soon', ar: 'قريباً' },
    category: 'github',
    year: '2026',
    title: { fr: 'evernote-ai', en: 'evernote-ai', ar: 'evernote-ai' },
    subtitle: {
      fr: 'Carnet de notes intelligent & proxy Cloudflare Worker',
      en: 'EverNote-Inspired AI Notebook Web App',
      ar: 'دفتر ملاحظات ذكي مستوحى من Evernote',
    },
    description: {
      fr: 'Application web de prise de notes inspirée d’Evernote intégrant page d’accueil, tableau de bord, authentification et proxy Cloudflare Worker pour l’accès API IA.',
      en: 'EverNote-inspired AI notebook web app featuring a landing page, dashboard, authentication views, and a Cloudflare Worker proxy for AI API access.',
      ar: 'تطبيق ويب لتدوين الملاحظات مستوحى من Evernote يضم صفحة رئيسية ولوحة تحكم وواجهات مصادقة وخادم وسيط Cloudflare Worker للذكاء الاصطناعي.',
    },
    stack: ['HTML5', 'AI Notebook', 'Cloudflare Worker', 'Auth UI'],
    actionLabel: { fr: 'Voir sur GitHub', en: 'View on GitHub', ar: 'عرض على GitHub' },
  },
  {
    id: 'pomodoro',
    sandboxId: 'pomodoro',
    category: 'productivity',
    featured: true,
    year: '2025',
    title: { fr: 'Pomodoro Timer Pro', en: 'Pomodoro Timer Pro', ar: 'مؤقت بومودورو برو' },
    subtitle: {
      fr: 'Minuterie circulaire & gestionnaire de tâches',
      en: 'Circular Focus Timer & Task Planner',
      ar: 'مؤقت تركيز دائري وإدارة المهام',
    },
    description: {
      fr: 'Outil de productivité combinant un cycle Pomodoro personnalisable (travail, pause courte, pause longue), suivi des tâches et statistiques hebdomadaires.',
      en: 'Productivity suite combining customizable Pomodoro cycles (focus, short break, long break), task management, and weekly session tracking.',
      ar: 'أداة إنتاجية تجمع بين دورات بومودورو القابلة للتخصيص (العمل، استراحة قصيرة، استراحة طويلة)، قائمة مهام وإحصاءات أسبوعية.',
    },
    stack: ['SVG Progress', 'LocalStorage', 'Productivité'],
    actionLabel: { fr: 'Ouvrir l’outil', en: 'Open Timer', ar: 'افتح الأداة' },
  },
  {
    id: 'airay-app',
    githubUrl: 'https://github.com/nwrs118/Airay_app_by_NeurovaSpace',
    livePending: true,
    liveLabel: { fr: 'Bientôt en ligne', en: 'Coming Soon', ar: 'قريباً' },
    category: 'github',
    featured: true,
    year: '2026',
    title: { fr: 'Airay_app_by_NeurovaSpace', en: 'Airay_app_by_NeurovaSpace', ar: 'Airay_app_by_NeurovaSpace' },
    subtitle: {
      fr: 'Calendrier de bureau minimaliste sous Electron',
      en: 'Minimalist Aesthetic Desktop Calendar',
      ar: 'تقويم مكتبي بسيط وأنيق بـ Electron',
    },
    description: {
      fr: 'Calendrier desktop minimaliste et esthétique développé pour le bureau avec Electron, HTML5 et CSS3.',
      en: 'Minimalist and aesthetic desktop calendar application crafted with Electron, HTML5, and CSS3.',
      ar: 'تطبيق تقويم لسطح المكتب بتصميم بسيط وأنيق مطوّر باستخدام Electron وHTML5 وCSS3.',
    },
    stack: ['Electron', 'HTML5', 'CSS3', 'Desktop App'],
    actionLabel: { fr: 'Voir sur GitHub', en: 'View on GitHub', ar: 'عرض على GitHub' },
  },
  {
    id: 'snake',
    sandboxId: 'snake',
    category: 'games',
    year: '2025',
    title: { fr: 'Snake Pro', en: 'Snake Pro', ar: 'الثعبان برو' },
    subtitle: {
      fr: 'Arcade Canvas avec bonus & obstacles',
      en: 'Canvas Arcade with Power-ups & Obstacles',
      ar: 'لعبة أركيد على Canvas مع مكافآت وعوائق',
    },
    description: {
      fr: 'Version enrichie du classique Snake sur HTML5 Canvas incluant nourritures spéciales (or, accélération, inversion), obstacles dynamiques et contrôle tactile ou clavier.',
      en: 'Enhanced HTML5 Canvas Snake featuring special food modifiers (golden bonus, speed boost, reverse controls), dynamic obstacles, and keyboard or touch controls.',
      ar: 'نسخة مطورة من لعبة الثعبان على HTML5 Canvas مع عناصر خاصة (مكافأة ذهبية، تسريع، عكس الاتجاه)، عوائق متحركة وتحكم بلوحة المفاتيح أو اللمس.',
    },
    stack: ['HTML5 Canvas', 'JavaScript', 'Game Loop'],
    actionLabel: { fr: 'Lancer le jeu', en: 'Launch Game', ar: 'ابدأ اللعب' },
  },
  {
    id: 'tictactoe',
    sandboxId: 'tictactoe',
    category: 'games',
    year: '2025',
    title: { fr: 'Tic Tac Toe Ultimate', en: 'Tic Tac Toe Ultimate', ar: 'إكس أو المتقدمة' },
    subtitle: {
      fr: 'Mode Duo & Intelligence Artificielle',
      en: 'Two-Player & Smart AI Mode',
      ar: 'وضع لاعبين وذكاء اصطناعي تكتيكي',
    },
    description: {
      fr: 'Morpion complet proposant un duel à deux joueurs ou face à une IA tactique, avec historique des coups, suggestion stratégique et suivi des manches.',
      en: 'Complete Tic Tac Toe experience offering local multiplayer or tactical AI opponent, complete with move history, smart hints, and round tracking.',
      ar: 'تجربة متكاملة للعبة إكس أو تدعم اللعب الثنائي أو ضد ذكاء اصطناعي مع سجل الحركات والتلميحات الذكية وتتبع الجولات.',
    },
    stack: ['Algorithmes IA', 'React', 'Interface Tactile'],
    actionLabel: { fr: 'Affronter l’IA', en: 'Play vs AI', ar: 'واجه الذكاء الاصطناعي' },
  },
  {
    id: 'pixeleater',
    sandboxId: 'pixeleater',
    category: 'games',
    year: '2025',
    title: { fr: 'Pixel Eater', en: 'Pixel Eater', ar: 'جامع البكسل' },
    subtitle: {
      fr: 'Serpent créatif & reconstitution d’œuvres',
      en: 'Creative Snake & Pixel Art Reconstruction',
      ar: 'لعبة فنية لإعادة بناء لوحات البكسل',
    },
    description: {
      fr: 'Concept hybride entre jeu d’arcade et toile artistique : collectez des pixels colorés sur la grille pour révéler progressivement une composition pixelisée.',
      en: 'Hybrid arcade-canvas concept: collect colored pixels across the grid to progressively reconstruct a pixel-art composition.',
      ar: 'فكرة مبتكرة تجمع بين الأركيد والفن الرقمي: اجمع وحدات البكسل الملونة على الشبكة لإكمال اللوحة الفنية تدريجياً.',
    },
    stack: ['Canvas 2D', 'Pixel Art', 'Game Design'],
    actionLabel: { fr: 'Explorer l’atelier', en: 'Play Canvas', ar: 'جرّب اللوحة' },
  },
  {
    id: 'weblab',
    sandboxId: 'weblab',
    category: 'lab',
    year: '2024–2025',
    title: { fr: 'Laboratoire Web & TP', en: 'Web & Academic Lab', ar: 'مختبر الويب والأعمال التطبيقية' },
    subtitle: {
      fr: 'Code-barres SVG, Calculatrice, Couleurs RGB & Algorithmique',
      en: 'SVG Barcode Generator, Calculator, RGB Studio & Algorithms',
      ar: 'مولد باركود SVG، حاسبة، استوديو ألوان RGB وخوارزميات',
    },
    description: {
      fr: 'Recueil interactif de mes travaux pratiques et utilitaires web : générateur de codes-barres vectoriels, calculatrice sécurisée, sélecteur RGB en direct et générateur géométrique.',
      en: 'Interactive collection of web utilities and academic exercises: vector barcode generator, safe calculator, live RGB color studio, and geometric pattern generator.',
      ar: 'مجموعة تفاعلية من الأدوات والأعمال التطبيقية: مولّد باركود متجهي، حاسبة آمنة، محرر ألوان RGB مباشر ومولّد أشكال هندسية.',
    },
    stack: ['DOM & SVG', 'Algorithmique', 'UI Utilitaires'],
    actionLabel: { fr: 'Tester les outils', en: 'Test Utilities', ar: 'جرّب الأدوات' },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: { fr: 'Mai 2025', en: 'May 2025', ar: 'ماي 2025' },
    organization: 'ISET Djerba',
    role: {
      fr: 'Préparation Métier & Projets Techniques',
      en: 'Career Preparation & Technical Projects',
      ar: 'التهيئة المهنية والمشاريع التقنية',
    },
    highlights: {
      fr: [
        'Développement d’un mini-projet applicatif en C#.',
        'Soutenance d’interfaces responsives avec Bootstrap et préparation professionnelle.',
      ],
      en: [
        'Built an application mini-project using C#.',
        'Presented responsive web interfaces with Bootstrap and career defense.',
      ],
      ar: [
        'تطوير مشروع تطبيقي مصغر بلغة C#.',
        'عرض واجهات ويب متجاوبة باستخدام Bootstrap والتحضير المهني.',
      ],
    },
  },
  {
    period: { fr: 'Janvier 2024', en: 'January 2024', ar: 'جانفي 2024' },
    organization: 'STEG — Société Tunisienne de l’Électricité et du Gaz',
    role: {
      fr: 'Stage d’Initiation en Développement & Design',
      en: 'Initiation Internship in Web & Visual Design',
      ar: 'تربّص تمهيدي في التطوير والتصميم',
    },
    highlights: {
      fr: [
        'Création d’éléments d’identification visuelle pour la structure.',
        'Conception et intégration d’un site web vitrine adapté aux besoins internes.',
      ],
      en: [
        'Created visual identity assets for the organization.',
        'Designed and built a clean showcase web interface.',
      ],
      ar: [
        'إنشاء عناصر هوية بصرية للمؤسسة.',
        'تصميم وتطوير واجهة ويب تعريفية متوافقة مع الاحتياجات الداخلية.',
      ],
    },
  },
  {
    period: { fr: 'Parcours Continu', en: 'Ongoing Track', ar: 'مسار مستمر' },
    organization: 'Neurva Space — Développement Systèmes Informatiques',
    role: {
      fr: 'Développeuse Systèmes Informatiques (Angular, Express.js, Java, UML & MongoDB)',
      en: 'IT Systems Developer (Angular, Express.js, Java, UML & MongoDB)',
      ar: 'مطوّرة أنظمة معلوماتية (Angular, Express.js, Java, UML وMongoDB)',
    },
    highlights: {
      fr: [
        'Analyse et modélisation de systèmes d’information avec UML et architecture orientée objet en Java.',
        'Conception d’applications full-stack avec Angular, Express.js et bases de données MongoDB.',
      ],
      en: [
        'Information systems analysis and modeling with UML alongside object-oriented architecture in Java.',
        'Full-stack web application development using Angular, Express.js, and MongoDB databases.',
      ],
      ar: [
        'تحليل ونمذجة أنظمة المعلومات باستخدام UML والبرمجة كائنية التوجه بـ Java.',
        'تطوير تطبيقات ويب متكاملة باستخدام Angular وExpress.js وقواعد بيانات MongoDB.',
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: { fr: 'Développement Web & UI', en: 'Web Development & UI', ar: 'تطوير الويب وواجهات المستخدم' },
    items: [
      {
        name: { fr: 'HTML5, CSS3 & JavaScript (JS)', en: 'HTML5, CSS3 & JavaScript (JS)', ar: 'HTML5 وCSS3 وJavaScript' },
        level: 94,
      },
      {
        name: { fr: 'Bootstrap & Tailwind CSS', en: 'Bootstrap & Tailwind CSS', ar: 'Bootstrap وTailwind CSS' },
        level: 90,
      },
      {
        name: { fr: 'Angular & TypeScript', en: 'Angular & TypeScript', ar: 'Angular وTypeScript' },
        level: 88,
      },
      {
        name: { fr: 'Express.js, Node.js & React', en: 'Express.js, Node.js & React', ar: 'Express.js وNode.js وReact' },
        level: 86,
      },
    ],
  },
  {
    title: { fr: 'Programmation & Systèmes Informatiques', en: 'Programming & IT Systems', ar: 'البرمجة وأنظمة المعلومات' },
    items: [
      {
        name: { fr: 'Langage C & Algorithmique', en: 'C Language & Algorithms', ar: 'لغة C والخوارزميات' },
        level: 85,
      },
      {
        name: { fr: 'Java (POO & Applications)', en: 'Java (OOP & Applications)', ar: 'Java (البرمجة الكائنية والتطبيقات)' },
        level: 86,
      },
      {
        name: { fr: 'Modélisation UML & SI', en: 'UML & Information Systems', ar: 'نمذجة UML وأنظمة المعلومات' },
        level: 88,
      },
      {
        name: { fr: 'Python, C# & Notions IA', en: 'Python, C# & AI Fundamentals', ar: 'Python وC# وأساسيات الذكاء الاصطناعي' },
        level: 80,
      },
    ],
  },
  {
    title: { fr: 'Bases de Données & Outils', en: 'Databases & Tooling', ar: 'قواعد البيانات والأدوات' },
    items: [
      {
        name: { fr: 'MongoDB (NoSQL)', en: 'MongoDB (NoSQL)', ar: 'MongoDB (NoSQL)' },
        level: 86,
      },
      {
        name: { fr: 'MySQL / PostgreSQL', en: 'MySQL / PostgreSQL', ar: 'MySQL / PostgreSQL' },
        level: 82,
      },
      {
        name: { fr: 'Firebase & API REST', en: 'Firebase & REST APIs', ar: 'Firebase وواجهات REST API' },
        level: 80,
      },
      {
        name: { fr: 'Git, Three.js & Design 3D', en: 'Git, Three.js & 3D Design', ar: 'Git وThree.js والتصميم ثلاثي الأبعاد' },
        level: 82,
      },
    ],
  },
];

export interface RadarAxisItem {
  id: string;
  axis: LocalizedText;
  level: number;
  target: number;
  stack: string;
  summary: LocalizedText;
}

export const SKILL_RADAR_DATA: RadarAxisItem[] = [
  {
    id: 'frontend',
    axis: { fr: 'Frontend & UI', en: 'Frontend & UI', ar: 'الواجهة الأمامية' },
    level: 92,
    target: 96,
    stack: 'HTML5 · CSS3 · JS · Angular · React · Bootstrap · Tailwind CSS',
    summary: {
      fr: 'Interfaces responsives modernes avec Angular, Tailwind CSS, Bootstrap et TypeScript.',
      en: 'Responsive modern interfaces built with Angular, Tailwind CSS, Bootstrap, and TypeScript.',
      ar: 'واجهات عصرية متجاوبة باستخدام Angular وTailwind CSS وBootstrap وTypeScript.',
    },
  },
  {
    id: 'backend',
    axis: { fr: 'Backend & API', en: 'Backend & APIs', ar: 'الواجهة الخلفية وAPI' },
    level: 86,
    target: 92,
    stack: 'Express.js · Node.js · Java · REST APIs',
    summary: {
      fr: 'Serveurs Express.js, routes REST structurées et logique applicative orientée objet en Java.',
      en: 'Express.js servers, structured REST routes, and object-oriented Java business logic.',
      ar: 'خوادم Express.js ومسارات REST منظمة ومنطق تطبيقي كائني التوجه بـ Java.',
    },
  },
  {
    id: 'uml',
    axis: { fr: 'Conception UML', en: 'UML Design', ar: 'تصميم UML' },
    level: 88,
    target: 94,
    stack: 'Diagrammes de classes · Cas d’utilisation · Séquences · SI',
    summary: {
      fr: 'Analyse des besoins et modélisation complète des systèmes d’information via UML.',
      en: 'Requirements analysis and full information-system modeling using UML diagrams.',
      ar: 'تحليل المتطلبات ونمذجة شاملة لأنظمة المعلومات باستخدام مخططات UML.',
    },
  },
  {
    id: 'architecture',
    axis: { fr: 'Architecture Systèmes', en: 'System Architecture', ar: 'هندسة الأنظمة' },
    level: 85,
    target: 92,
    stack: 'Langage C · Java POO · Architecture MVC · Algorithmique',
    summary: {
      fr: 'Fondamentaux solides en langage C, structuration logicielle et séparation des couches.',
      en: 'Strong C programming fundamentals, modular software layering, and MVC architecture.',
      ar: 'أساسيات متينة في لغة C وتنظيم البرمجيات وفصل الطبقات وفق نمط MVC.',
    },
  },
  {
    id: 'databases',
    axis: { fr: 'Bases de Données', en: 'Databases', ar: 'قواعد البيانات' },
    level: 85,
    target: 90,
    stack: 'MongoDB · MySQL · PostgreSQL · Firebase',
    summary: {
      fr: 'Modélisation relationnelle SQL et gestion de schémas documentaires NoSQL avec MongoDB.',
      en: 'Relational SQL modeling and NoSQL document schema design with MongoDB.',
      ar: 'تصميم قواعد البيانات العلائقية SQL وإدارة المخططات الوثائقية NoSQL عبر MongoDB.',
    },
  },
  {
    id: 'ai3d',
    axis: { fr: 'IA, 3D & Jeux', en: 'AI, 3D & Games', ar: 'الذكاء الاصطناعي و3D' },
    level: 82,
    target: 88,
    stack: 'Python · C# · Three.js · Notions IA · Design 3D',
    summary: {
      fr: 'Notions d’intelligence artificielle, programmation C#/Python et scènes 3D Three.js.',
      en: 'AI fundamentals, C#/Python game logic, and interactive Three.js 3D scenes.',
      ar: 'مبادئ الذكاء الاصطناعي وبرمجة الألعاب بـ C#/Python ومشاهد ثلاثية الأبعاد عبر Three.js.',
    },
  },
];

export const SPOKEN_LANGUAGES = [
  { name: { fr: 'Arabe', en: 'Arabic', ar: 'العربية' }, note: { fr: 'Langue maternelle', en: 'Native', ar: 'اللغة الأم' } },
  { name: { fr: 'Français', en: 'French', ar: 'الفرنسية' }, note: { fr: 'Courant (B2)', en: 'Fluent (B2)', ar: 'طلاقة (B2)' } },
  { name: { fr: 'Anglais', en: 'English', ar: 'الإنجليزية' }, note: { fr: 'Professionnel (B2)', en: 'Professional (B2)', ar: 'مستوى مهني (B2)' } },
  { name: { fr: 'Allemand', en: 'German', ar: 'الألمانية' }, note: { fr: 'Notions', en: 'Elementary', ar: 'أساسيات' } },
];

export const CV_DATA = {
  fullName: 'Nawress Boukaraya',
  headline: {
    fr: 'Étudiante DSI — Stage en informatique',
    en: 'IT Systems Student — Software Internship',
    ar: 'طالبة تطوير أنظمة المعلومات — تربّص في الإعلامية',
  },
  profile: {
    fr: 'Étudiante en deuxième année de licence en Développement des Systèmes d’Information (DSI) à l’ISET de Tataouine. Après un premier stage à la STEG, je souhaite approfondir mes compétences en développement. Je m’intéresse au génie logiciel, au Web, aux applications et à la robotique.',
    en: 'Second-year Information Systems Development (DSI) undergraduate at ISET Tataouine. Following an initial internship at STEG, I aim to strengthen my software engineering skills across web development, applications, and robotics.',
    ar: 'طالبة في السنة الثانية إجازة في تطوير أنظمة المعلومات (DSI) بالمعهد العالي للدراسات التكنولوجية بتطاوين. بعد تربص أول بالشركة التونسية للكهرباء والغاز (STEG)، أسعى لتعميق مهاراتي في تطوير البرمجيات والويب والتطبيقات والروبوتات.',
  },
  objective: {
    fr: 'Intégrer une structure informatique pour découvrir un environnement professionnel, renforcer mes compétences en développement et participer à des tâches concrètes en informatique.',
    en: 'Join an engineering team to gain hands-on industry experience, deepen my development skills, and contribute to real-world IT projects.',
    ar: 'الالتحاق بفريق تقني لاكتساب خبرة عملية في بيئة مهنية، وتطوير مهاراتي البرمجية والمساهمة في مشاريع معلوماتية ملموسة.',
  },
  education: {
    period: {
      fr: '2025–2026 (En cours)',
      en: '2025–2026 (Ongoing)',
      ar: '2025–2026 (حالياً)',
    },
    school: 'ISET de Tataouine',
    degree: {
      fr: 'Licence 2 en Développement des Systèmes d’Information (DSI)',
      en: 'B.Sc. Year 2 in Information Systems Development (DSI)',
      ar: 'إجازة سنة ثانية في تطوير أنظمة المعلومات (DSI)',
    },
  },
  experience: {
    title: {
      fr: 'Stage d’initiation — STEG, Tataouine (2024)',
      en: 'Initiation Internship — STEG, Tataouine (2024)',
      ar: 'تربّص تمهيدي — الشركة التونسية للكهرباء والغاز (STEG)، تطاوين (2024)',
    },
    summary: {
      fr: 'Découverte des services techniques et informatiques. Observation des systèmes d’information de l’entreprise.',
      en: 'Explored technical and IT departments and observed enterprise information systems in operation.',
      ar: 'استكشاف الأقسام التقنية والمعلوماتية وملاحظة سير أنظمة المعلومات داخل المؤسسة.',
    },
  },
  projects: [
    {
      title: {
        fr: 'Application de gestion de produits (2026)',
        en: 'Product Management App (2026)',
        ar: 'تطبيق إدارة المنتجات (2026)',
      },
      detail: {
        fr: 'Développement d’une application CRUD avec filtrage dynamique et validation des saisies.',
        en: 'Built a CRUD web application featuring dynamic filtering and input validation.',
        ar: 'تطوير تطبيق CRUD مع تصفية ديناميكية والتحقق من صحة المدخلات.',
      },
    },
    {
      title: {
        fr: 'Airey — Calendrier pour ordinateur (2026)',
        en: 'Airey — Desktop Calendar App (2026)',
        ar: 'Airey — تقويم لسطح المكتب (2026)',
      },
      detail: {
        fr: 'Création d’une application multiplateforme de gestion du temps.',
        en: 'Created a cross-platform desktop time-management and scheduling application.',
        ar: 'إنشاء تطبيق متعدد المنصات لتنظيم الوقت وإدارة المواعيد.',
      },
    },
    {
      title: {
        fr: 'Application météo (2026)',
        en: 'Weather Web App (2026)',
        ar: 'تطبيق الطقس (2026)',
      },
      detail: {
        fr: 'Développement d’une application Web affichant des prévisions météorologiques en temps réel à partir d’API externes.',
        en: 'Developed a real-time weather web application powered by external APIs.',
        ar: 'تطوير تطبيق ويب يعرض توقعات الطقس لحظياً بالاعتماد على واجهات API خارجية.',
      },
    },
    {
      title: {
        fr: 'Hackathon — Hackerspace GOMYCODE, Tataouine (2026)',
        en: 'Hackathon — GOMYCODE Hackerspace, Tataouine (2026)',
        ar: 'هاكاثون — Hackerspace GOMYCODE، تطاوين (2026)',
      },
      detail: {
        fr: 'Conception et prototypage d’une application en équipe. Documentation collaborative avec Evernote et NotebookLM.',
        en: 'Collaborative app ideation and rapid prototyping with Evernote and NotebookLM documentation.',
        ar: 'تصميم وبناء نموذج أولي لتطبيق ضمن فريق مع توثيق تعاوني عبر Evernote وNotebookLM.',
      },
    },
  ],
  activities: {
    title: {
      fr: 'Membre active — Club Dune Code et Robotique, ISET de Tataouine (2025–2026, En cours)',
      en: 'Active Member — Dune Code & Robotics Club, ISET Tataouine (2025–2026, Ongoing)',
      ar: 'عضو نشط — نادي Dune Code والروبوتات، ISET تطاوين (2025–2026، حالياً)',
    },
    detail: {
      fr: 'Participation à des projets de programmation, de développement logiciel et de robotique.',
      en: 'Contributing to programming, software engineering, and robotics club projects.',
      ar: 'المشاركة في مشاريع البرمجة وتطوير البرمجيات والروبوتات.',
    },
  },
  certifications: {
    fr: [
      'Culture Club 2026 — Online Language & Cultural Exchange Program (Décembre 2026)',
      'Git & GitHub — Version Control Workshop, Google Developer Group (GDG ZUJ) (Décembre 2026)',
      'Les fondamentaux de l’intelligence artificielle (IA) — FUN et CNFPT (Novembre 2026)',
      'Machine Learning & Deep Learning — Workshop, Centre 4C, ISET Tataouine (12 octobre 2026)',
      'Design Thinking & Lean Canvas — IEEE SIGHT, APII et Djerba Business Incubator (Avril 2025)',
      'Gestion du temps, gestion du stress et intelligence émotionnelle — Club VESOS TN, ISET de Djerba (Mars 2025)',
      'Compétences relationnelles (Soft Skills) — Youth Inclusion and Employment Project (YIEP), GAME et The Changers (2025)',
    ],
    en: [
      'Culture Club 2026 — Online Language & Cultural Exchange Program (December 2026)',
      'Git & GitHub — Version Control Workshop, Google Developer Group (GDG ZUJ) (December 2026)',
      'Fundamentals of Artificial Intelligence (AI) — FUN & CNFPT (November 2026)',
      'Machine Learning & Deep Learning — Workshop, 4C Center, ISET Tataouine (October 12, 2026)',
      'Design Thinking & Lean Canvas — IEEE SIGHT, APII & Djerba Business Incubator (April 2025)',
      'Time Management, Stress Management & Emotional Intelligence — VESOS TN Club, ISET Djerba (March 2025)',
      'Soft Skills — Youth Inclusion and Employment Project (YIEP), GAME & The Changers (2025)',
    ],
    ar: [
      'Culture Club 2026 — برنامج التبادل اللغوي والثقافي عبر الإنترنت (ديسمبر 2026)',
      'Git & GitHub — ورشة التحكم في الإصدارات، GDG ZUJ (ديسمبر 2026)',
      'أساسيات الذكاء الاصطناعي — FUN وCNFPT (نوفمبر 2026)',
      'تعلم الآلة والتعلم العميق — ورشة عمل، مركز 4C، ISET تطاوين (12 أكتوبر 2026)',
      'التفكير التصميمي وLean Canvas — IEEE SIGHT وAPII وحاضنة جربة (أفريل 2025)',
      'إدارة الوقت والضغط والذكاء العاطفي — نادي VESOS TN، ISET جربة (مارس 2025)',
      'المهارات الحياتية والمهنية — مشروع YIEP، GAME وThe Changers (2025)',
    ],
  },
  technicalSkills: [
    { label: { fr: 'Langages de programmation', en: 'Programming languages', ar: 'لغات البرمجة' }, items: 'C, Java, Python, JavaScript, TypeScript' },
    { label: { fr: 'Développement Web & Apps', en: 'Web & app development', ar: 'تطوير الويب والتطبيقات' }, items: 'Angular, React, Node.js, Express.js, Electron, HTML5, CSS3, REST APIs' },
    { label: { fr: 'Bases de données', en: 'Databases', ar: 'قواعد البيانات' }, items: 'SQL, MongoDB' },
    { label: { fr: 'Outils & Méthodologies', en: 'Tools & workflow', ar: 'الأدوات والمنهجيات' }, items: 'Git, GitHub, Figma, Canva' },
    { label: { fr: 'Conception & Innovation', en: 'Design & innovation', ar: 'التصميم والابتكار' }, items: 'Design Thinking, Lean Canvas' },
  ],
  softSkills: {
    fr: [
      'Travail en équipe et collaboration',
      'Résolution de problèmes',
      'Gestion du temps et des priorités',
      'Adaptabilité et autonomie',
      'Communication et esprit d’initiative',
    ],
    en: [
      'Teamwork & collaboration',
      'Problem solving',
      'Time & priority management',
      'Adaptability & autonomy',
      'Communication & initiative',
    ],
    ar: [
      'العمل الجماعي والتعاون',
      'حل المشكلات',
      'إدارة الوقت والأولويات',
      'المرونة والاستقلالية',
      'التواصل وروح المبادرة',
    ],
  },
  languages: [
    { name: { fr: 'Arabe', en: 'Arabic', ar: 'العربية' }, level: { fr: 'Langue maternelle', en: 'Native', ar: 'اللغة الأم' } },
    { name: { fr: 'Français', en: 'French', ar: 'الفرنسية' }, level: { fr: 'B2', en: 'B2', ar: 'B2' } },
    { name: { fr: 'Anglais', en: 'English', ar: 'الإنجليزية' }, level: { fr: 'B2', en: 'B2', ar: 'B2' } },
  ],
};

export const CREATIVE_JOURNAL = {
  personaLead: {
    fr: 'Originaire de Tataouine, je navigue entre la rigueur de l’architecture logicielle et la douceur de l’expression artistique. Mon goût pour le dessin, l’écriture et la psychologie humaine nourrit chaque projet numérique que je construis.',
    en: 'Hailing from Tataouine, I move naturally between the rigor of software architecture and the warmth of artistic expression. My love for sketching, writing, and human insight shapes every digital experience I craft.',
  },
  writing: {
    fr: "L'écriture est pour moi bien plus qu'un simple moyen de communication : c'est une manière de donner vie à mes pensées, à mon imagination et à mes émotions. Chaque texte — récit, poème ou réflexion — est une aventure intérieure entreprise avec sincérité.",
    en: 'Writing is far more than simple communication to me: it is a way to bring thoughts, imagination, and emotions to life. Every story, poem, or reflection is an inner journey crafted with sincerity.',
  },
  drawing: {
    fr: "Le dessin est un langage silencieux qui transforme mes idées en images. Qu'il s'agisse d'un croquis spontané, d'un personnage ou d'une scène imaginaire, chaque trait de crayon m'apprend à observer le monde autrement.",
    en: 'Drawing is a silent language that turns ideas into imagery. Whether a spontaneous sketch, a character, or an imaginary scene, every pencil stroke teaches me to observe the world differently.',
  },
  personalTraits: [
    {
      id: 'curiosity',
      title: { fr: 'Curiosité Technique & Artistique', en: 'Technical & Artistic Curiosity' },
      detail: {
        fr: 'Toujours en train de relier la logique des systèmes informatiques (UML, Java, C) au plaisir visuel du design 3D et de l’illustration.',
        en: 'Always bridging systems engineering logic (UML, Java, C) with the visual storytelling of 3D design and illustration.',
      },
    },
    {
      id: 'empathy',
      title: { fr: 'Intelligence Émotionnelle & Écoute', en: 'Emotional Intelligence & Empathy' },
      detail: {
        fr: 'Attentive à la psychologie humaine et au travail d’équipe, j’accorde autant d’importance à l’expérience utilisateur qu’à la propreté du code.',
        en: 'Attuned to human insight and collaboration, I care as deeply about user experience as I do about clean architecture.',
      },
    },
    {
      id: 'focus',
      title: { fr: 'Discipline & Temps Créatif', en: 'Focus & Intentional Rhythm' },
      detail: {
        fr: 'Adepte de la méthode Pomodoro et de la gestion du temps pour garder un espace serein dédié à la lecture, au croquis et à l’apprentissage.',
        en: 'Guided by Pomodoro sprints and mindful time management to protect quiet hours for reading, sketching, and deep study.',
      },
    },
    {
      id: 'languages',
      title: { fr: 'Ouverture Culturelle (4 Langues)', en: 'Cultural Openness (4 Languages)' },
      detail: {
        fr: 'De l’arabe au français, à l’anglais, avec des notions d’allemand : chaque langue ouvre une nouvelle fenêtre sur le monde.',
        en: 'From Arabic and French to English, plus foundations in German — every language opens a fresh lens on the world.',
      },
    },
  ],
  journalEntries: [
    {
      id: 'logic-poetry',
      tag: { fr: 'Réflexion', en: 'Reflection' },
      title: { fr: 'Entre logique et poésie', en: 'Between Logic and Poetry' },
      excerpt: {
        fr: 'Concevoir un diagramme UML ressemble parfois à esquisser un récit : chaque classe a un rôle, chaque relation raconte une interaction humaine.',
        en: 'Drafting a UML diagram feels much like outlining a story: every entity holds a purpose, and every relation narrates an interaction.',
      },
    },
    {
      id: 'south-light',
      tag: { fr: 'Carnet', en: 'Notebook' },
      title: { fr: 'Les couleurs du Sud', en: 'Colors of the South' },
      excerpt: {
        fr: 'La lumière chaude de Tataouine inspire mes palettes orangées et mes contrastes nets — entre pierre claire et ciel nocturne profond.',
        en: 'The warm light of Tataouine inspires my orange palettes and crisp contrasts — poised between pale limestone and deep night skies.',
      },
    },
    {
      id: 'silent-sketch',
      tag: { fr: 'Croquis', en: 'Sketchbook' },
      title: { fr: 'Observer avant de coder', en: 'Observe Before Coding' },
      excerpt: {
        fr: 'Avant d’ouvrir Angular ou Three.js, tout commence sur papier : un croquis rapide libère l’idée bien avant la première ligne de syntaxe.',
        en: 'Before opening Angular or Three.js, everything starts on paper: a quick pencil sketch frees the idea long before the first line of code.',
      },
    },
  ],
  anime: [
    { title: 'Le Roi Lion — Disney Animation', note: { fr: 'Courage & transmission', en: 'Courage & legacy' } },
    { title: 'Le Voyage de Chihiro — Studio Ghibli', note: { fr: 'Poésie visuelle & persévérance', en: 'Visual poetry & resilience' } },
    { title: "Avatar : Le Dernier Maître de l'Air", note: { fr: 'Équilibre & sagesse intérieure', en: 'Balance & inner wisdom' } },
    { title: 'Coco — Pixar Animation', note: { fr: 'Mémoire, famille & musique', en: 'Memory, family & music' } },
    { title: 'Mon Voisin Totoro — Studio Ghibli', note: { fr: 'Émerveillement & nature', en: 'Wonder & quiet nature' } },
  ],
  books: [
    {
      title: "L'Alchimiste — Paulo Coelho",
      shortTitle: "L'Alchimiste",
      author: 'Paulo Coelho',
      genre: { fr: 'Roman initiatique', en: 'Philosophical Novel' },
      spineColor: '#EA580C',
      note: { fr: 'Suivre sa légende personnelle', en: 'Following one’s personal legend' },
    },
    {
      title: 'Le Petit Prince — Antoine de Saint-Exupéry',
      shortTitle: 'Le Petit Prince',
      author: 'Antoine de Saint-Exupéry',
      genre: { fr: 'Conte poétique', en: 'Poetic Tale' },
      spineColor: '#38BDF8',
      note: { fr: 'L’essentiel est invisible pour les yeux', en: 'What is essential is invisible to the eye' },
    },
    {
      title: '1984 — George Orwell',
      shortTitle: '1984',
      author: 'George Orwell',
      genre: { fr: 'Dystopie', en: 'Dystopian Fiction' },
      spineColor: '#EF4444',
      note: { fr: 'Esprit critique & liberté', en: 'Critical thinking & freedom' },
    },
    {
      title: 'Les Misérables — Victor Hugo',
      shortTitle: 'Les Misérables',
      author: 'Victor Hugo',
      genre: { fr: 'Classique littéraire', en: 'Classic Literature' },
      spineColor: '#10B981',
      note: { fr: 'Humanité & justice', en: 'Humanity & compassion' },
    },
    {
      title: 'Harry Potter — J.K. Rowling',
      shortTitle: 'Harry Potter',
      author: 'J.K. Rowling',
      genre: { fr: 'Fantasy', en: 'Fantasy' },
      spineColor: '#A855F7',
      note: { fr: 'Imagination & amitié', en: 'Imagination & friendship' },
    },
  ],
  unsplashGallery: [
    // Nature (4)
    {
      id: 'nature-1',
      topic: 'nature' as const,
      title: { fr: 'Horizons Naturels & Sérénité', en: 'Natural Horizons & Serenity' },
      imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/nature',
    },
    {
      id: 'nature-2',
      topic: 'nature' as const,
      title: { fr: 'Lumière Botanique & Fleurs', en: 'Botanical Light & Florals' },
      imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/nature',
    },
    {
      id: 'nature-3',
      topic: 'nature' as const,
      title: { fr: 'Brume Matinale & Sommets', en: 'Morning Mist & Peaks' },
      imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/nature',
    },
    {
      id: 'nature-4',
      topic: 'nature' as const,
      title: { fr: 'Forêt & Rayons Dorés', en: 'Forest & Golden Light' },
      imageUrl: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/nature',
    },
    // Books (4)
    {
      id: 'books-1',
      topic: 'books' as const,
      title: { fr: 'Pages Ouvertes & Librairie', en: 'Open Pages & Bookshop' },
      imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/books',
    },
    {
      id: 'books-2',
      topic: 'books' as const,
      title: { fr: 'Lecture & Carnets d’Étude', en: 'Quiet Reading & Study Desk' },
      imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/books',
    },
    {
      id: 'books-3',
      topic: 'books' as const,
      title: { fr: 'Piles de Romans & Papier', en: 'Stacked Novels & Paper' },
      imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/books',
    },
    {
      id: 'books-4',
      topic: 'books' as const,
      title: { fr: 'Grande Bibliothèque Classique', en: 'Classic Library Shelves' },
      imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/books',
    },
    // Photography (4)
    {
      id: 'photography-1',
      topic: 'photography' as const,
      title: { fr: 'Photographie & Cinéma', en: 'Photography & Cinema Framing' },
      imageUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/photography',
    },
    {
      id: 'photography-2',
      topic: 'photography' as const,
      title: { fr: 'Jeux d’Ombres & Idées', en: 'Light, Shadows & Visuals' },
      imageUrl: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/photography',
    },
    {
      id: 'photography-3',
      topic: 'photography' as const,
      title: { fr: 'Objectif & Prise de Vue', en: 'Vintage Lens & Capture' },
      imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/photography',
    },
    {
      id: 'photography-4',
      topic: 'photography' as const,
      title: { fr: 'Regard Photographique', en: 'Street & Daylight Frame' },
      imageUrl: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/photography',
    },
    // Drawing (4)
    {
      id: 'drawing-1',
      topic: 'drawing' as const,
      title: { fr: 'Atelier Dessin & Création', en: 'Drawing & Visual Studio' },
      imageUrl: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/drawing',
    },
    {
      id: 'drawing-2',
      topic: 'drawing' as const,
      title: { fr: 'Pinceaux & Esquisses Couleur', en: 'Brushes & Color Sketches' },
      imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/drawing',
    },
    {
      id: 'drawing-3',
      topic: 'drawing' as const,
      title: { fr: 'Palette & Pigments d’Atelier', en: 'Studio Palette & Pigments' },
      imageUrl: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/drawing',
    },
    {
      id: 'drawing-4',
      topic: 'drawing' as const,
      title: { fr: 'Toile & Inspiration Abstraite', en: 'Canvas & Abstract Lines' },
      imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/drawing',
    },
    // Travels (4)
    {
      id: 'travels-1',
      topic: 'travels' as const,
      title: { fr: 'Voyages & Évasion', en: 'Travels & New Horizons' },
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/travel',
    },
    {
      id: 'travels-2',
      topic: 'travels' as const,
      title: { fr: 'Lacs Alpins & Découverte', en: 'Alpine Lakes & Discovery' },
      imageUrl: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/travel',
    },
    {
      id: 'travels-3',
      topic: 'travels' as const,
      title: { fr: 'Routes Ouvertes & Liberté', en: 'Open Roads & Wandering' },
      imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/travel',
    },
    {
      id: 'travels-4',
      topic: 'travels' as const,
      title: { fr: 'Carnet de Route & Aventure', en: 'Travel Journal & Adventure' },
      imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/travel',
    },
    // Music (4)
    {
      id: 'music-1',
      topic: 'music' as const,
      title: { fr: 'Musique & Ambiance Studio', en: 'Music & Studio Rhythm' },
      imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/music',
    },
    {
      id: 'music-2',
      topic: 'music' as const,
      title: { fr: 'Scènes & Émotions Sonores', en: 'Live Sound & Emotion' },
      imageUrl: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/music',
    },
    {
      id: 'music-3',
      topic: 'music' as const,
      title: { fr: 'Accords & Harmonies Nocturnes', en: 'Evening Chords & Harmony' },
      imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/music',
    },
    {
      id: 'music-4',
      topic: 'music' as const,
      title: { fr: 'Partitions & Mélodies Classiques', en: 'Sheet Music & Classical Notes' },
      imageUrl: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=900&q=80',
      unsplashUrl: 'https://unsplash.com/s/photos/music',
    },
  ],
  quotes: [
    {
      fr: "L'imagination est plus importante que le savoir. — Albert Einstein",
      en: 'Imagination is more important than knowledge. — Albert Einstein',
    },
    {
      fr: "La créativité, c'est l'intelligence qui s'amuse. — Albert Einstein",
      en: 'Creativity is intelligence having fun. — Albert Einstein',
    },
    {
      fr: 'La musique exprime ce qui ne peut être dit. — Victor Hugo',
      en: 'Music expresses that which cannot be said. — Victor Hugo',
    },
    {
      fr: "Dessiner, c'est rendre visible l'invisible. — Paul Klee",
      en: 'Art does not reproduce the visible; rather, it makes visible. — Paul Klee',
    },
  ],
};
