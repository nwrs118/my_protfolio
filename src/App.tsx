import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  FileText,
  Github,
  Globe,
  Languages,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Play,
  Search,
  Send,
  Sun,
  X,
} from 'lucide-react';
import {
  EXPERIENCES,
  Language,
  LocalizedText,
  PROFILE,
  ProjectCategory,
  PROJECTS,
  SandboxId,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  tr,
} from './data/portfolioData';
import { ProjectThumbnail } from './components/ProjectThumbnails';
import { MemoryGameSandbox } from './components/sandboxes/MemoryGameSandbox';
import { SnakeProSandbox } from './components/sandboxes/SnakeProSandbox';
import { TicTacToeSandbox } from './components/sandboxes/TicTacToeSandbox';
import { PomodoroSandbox } from './components/sandboxes/PomodoroSandbox';
import { PixelEaterSandbox } from './components/sandboxes/PixelEaterSandbox';
import { WebLabSandbox } from './components/sandboxes/WebLabSandbox';
import { ThreeSystemsScene } from './components/ThreeSystemsScene';
import { SkillsRadarChart } from './components/SkillsRadarChart';
import { InteractiveIdentityCard } from './components/InteractiveIdentityCard';
import { CvModal } from './components/CvModal';
import { ScrollReveal } from './components/ScrollReveal';
import { CustomCursor } from './components/CustomCursor';

const CATEGORY_LABELS: Record<ProjectCategory, LocalizedText> = {
  all: { fr: 'Tous', en: 'All', ar: 'الكل' },
  github: { fr: 'GitHub', en: 'GitHub', ar: 'GitHub' },
  games: { fr: 'Jeux', en: 'Games', ar: 'ألعاب' },
  productivity: { fr: 'Productivité', en: 'Productivity', ar: 'إنتاجية' },
  lab: { fr: 'Outils & TP', en: 'Web Lab', ar: 'مختبر الويب' },
};

const LANG_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'fr', short: 'FR', label: 'Français' },
  { code: 'ar', short: 'ع', label: 'العربية' },
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('neurva_lang');
      if (saved === 'en' || saved === 'ar' || saved === 'fr') return saved;
      return 'fr';
    } catch {
      return 'fr';
    }
  });

  const [dark, setDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('neurva_theme');
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
    } catch {
      // ignore
    }
    return true;
  });

  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [projectQuery, setProjectQuery] = useState('');
  const [activeSandbox, setActiveSandbox] = useState<SandboxId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCv, setShowCv] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Contact form state
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('neurva_theme', dark ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('neurva_lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveSandbox(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const normalizeText = (text: string) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const normalizedQuery = normalizeText(projectQuery.trim());

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesCategory = filter === 'all' || p.category === filter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const searchable = normalizeText(
      [
        p.title.fr,
        p.title.en,
        p.title.ar,
        p.subtitle[lang],
        p.description[lang],
        ...p.stack,
        CATEGORY_LABELS[p.category][lang],
        p.year,
      ].join(' ')
    );
    return searchable.includes(normalizedQuery);
  });

  const activeProject = activeSandbox ? PROJECTS.find((p) => p.sandboxId === activeSandbox) : null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !email.includes('@') || message.length < 6) {
      setFormStatus('error');
      setFormError(
        tr(
          lang,
          'Veuillez renseigner votre nom, un e-mail valide et un message.',
          'Please enter your name, a valid email, and a short message.',
          'يرجى إدخال اسمك وبريد إلكتروني صالح ورسالة قصيرة.'
        )
      );
      return;
    }

    setFormError('');
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('sent');
      setFormState({ name: '', email: '', message: '' });
    }, 550);
  };

  const navLinks = [
    { href: '#architecture-3d', label: tr(lang, '3D Studio', '3D Studio', 'استوديو 3D') },
    { href: '#projets', label: tr(lang, 'Projets', 'Projects', 'المشاريع') },
    { href: '#parcours', label: tr(lang, 'Parcours', 'Experience', 'المسار') },
    { href: '#competences', label: tr(lang, 'Compétences', 'Skills', 'المهارات') },
    { href: '#contact', label: tr(lang, 'Contact', 'Contact', 'التواصل') },
  ];

  const renderSandbox = (id: SandboxId) => {
    switch (id) {
      case 'memory':
        return <MemoryGameSandbox lang={lang} />;
      case 'snake':
        return <SnakeProSandbox lang={lang} />;
      case 'tictactoe':
        return <TicTacToeSandbox lang={lang} />;
      case 'pomodoro':
        return <PomodoroSandbox lang={lang} />;
      case 'pixeleater':
        return <PixelEaterSandbox lang={lang} />;
      case 'weblab':
        return <WebLabSandbox lang={lang} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased transition-colors duration-200 dark:bg-[#09090B] dark:text-zinc-100">
      <CustomCursor />
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/85 bg-[#F8FAFC]/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090B]/90">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 lg:gap-8">
          {/* Zone 1: Brand wordmark only */}
          <a
            href="#top"
            dir="ltr"
            className="group inline-flex shrink-0 items-baseline whitespace-nowrap"
          >
            <span className="neon-orange-wordmark font-brand-syne text-xl font-extrabold leading-none">
              &lt;
            </span>
            <span className="font-brand-syne px-0.5 text-lg font-extrabold tracking-tight text-zinc-950 transition-colors sm:text-xl dark:text-white">
              {PROFILE.brand}
            </span>
            <span className="neon-orange-wordmark font-brand-syne text-xl font-extrabold leading-none">
              /&gt;
            </span>
          </a>

          {/* Zone 2: Navigation links */}
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher (EN/FR/ع) + Dark Mode Toggle + CTA + mobile toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <div
              role="group"
              aria-label={tr(lang, 'Changer de langue', 'Switch language', 'تغيير اللغة')}
              className="hidden items-center rounded-lg border border-slate-200 bg-white p-0.5 sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900"
            >
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  title={opt.label}
                  aria-label={opt.label}
                  aria-pressed={lang === opt.code}
                  className={`min-w-[30px] rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
                    lang === opt.code
                      ? 'bg-orange-400 text-zinc-950'
                      : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              title={
                dark
                  ? tr(lang, 'Activer le mode clair', 'Switch to light mode', 'التبديل إلى الوضع الفاتح')
                  : tr(lang, 'Activer le mode sombre', 'Switch to dark mode', 'التبديل إلى الوضع الداكن')
              }
              aria-label={
                dark
                  ? tr(lang, 'Activer le mode clair', 'Switch to light mode', 'التبديل إلى الوضع الفاتح')
                  : tr(lang, 'Activer le mode sombre', 'Switch to dark mode', 'التبديل إلى الوضع الداكن')
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-orange-500/70 hover:text-orange-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-orange-400 dark:hover:border-orange-500/70 dark:hover:text-orange-300"
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className="uiverse-btn-primary hidden whitespace-nowrap rounded-lg bg-orange-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-300 lg:inline-flex"
            >
              {tr(lang, 'Me contacter', 'Get in Touch', 'تواصل معي')}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={tr(lang, 'Ouvrir le menu', 'Toggle menu', 'فتح القائمة')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 lg:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-[#F8FAFC] px-6 py-4 lg:hidden dark:border-zinc-800 dark:bg-[#09090B]">
            <nav className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-sm font-medium text-slate-700 dark:text-zinc-300"
                >
                  {item.label}
                </a>
              ))}

              <div className="mt-2 flex items-center justify-between gap-3 border-t border-slate-200 pt-3 sm:hidden dark:border-zinc-800">
                <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                  {tr(lang, 'Langue', 'Language', 'اللغة')}
                </span>
                <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                  {LANG_OPTIONS.map((opt) => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => setLang(opt.code)}
                      className={`min-w-[34px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                        lang === opt.code
                          ? 'bg-orange-400 text-zinc-950'
                          : 'text-slate-600 dark:text-zinc-400'
                      }`}
                    >
                      {opt.short}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex justify-center rounded-lg bg-orange-400 px-4 py-2.5 text-sm font-semibold text-zinc-950"
              >
                {tr(lang, 'Me contacter', 'Get in Touch', 'تواصل معي')}
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Split + 4-Column Proof Strip */}
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Intro */}
            <ScrollReveal className="flex flex-col justify-center gap-8 lg:col-span-6">
              <div className="space-y-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  {PROFILE.fullName} · {PROFILE.location[lang]} ·{' '}
                  {tr(lang, 'Systèmes Informatiques', 'IT Systems Dev', 'تطوير أنظمة المعلومات')}
                </p>

                <h1 className="font-display text-balance text-4xl font-bold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.4rem] dark:text-zinc-50">
                  {lang === 'fr' ? (
                    <>
                      Développeuse en{' '}
                      <span className="font-serif-editorial font-normal italic text-orange-600 dark:text-orange-400">
                        systèmes informatiques
                      </span>
                      , Angular, Java & UML.
                    </>
                  ) : lang === 'ar' ? (
                    <>
                      مطوّرة{' '}
                      <span className="font-bold text-orange-600 dark:text-orange-400">
                        أنظمة معلوماتية
                      </span>{' '}
                      بـ Angular وExpress.js وJava وUML.
                    </>
                  ) : (
                    <>
                      Building{' '}
                      <span className="font-serif-editorial font-normal italic text-orange-600 dark:text-orange-400">
                        IT systems
                      </span>{' '}
                      with Angular, Express.js, Java & UML.
                    </>
                  )}
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
                  {tr(
                    lang,
                    'Bienvenue dans Neurova Space. Orientée développement des systèmes informatiques, je conçois des architectures UML, des API Express.js avec MongoDB, des interfaces Angular et des applications Java.',
                    'Welcome to Neurova Space. Focused on IT systems development, I design UML architectures, Express.js & MongoDB backends, Angular interfaces, and object-oriented Java applications.',
                    'مرحباً بكم في Neurova Space. بصفتي مطوّرة أنظمة معلوماتية، أصمّم معماريات UML، وواجهات خلفية بـ Express.js وMongoDB، وواجهات أمامية بـ Angular وتطبيقات Java.'
                  )}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <a
                    href="#projets"
                    className="uiverse-btn-primary inline-flex items-center gap-2 rounded-lg bg-orange-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-300"
                  >
                    {tr(lang, 'Explorer les projets', 'Explore Projects', 'استكشف المشاريع')}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="uiverse-btn-github inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-zinc-950 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-orange-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    <Github className="uiverse-gh-icon h-4 w-4 text-orange-400" />
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowCv(true)}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition-colors hover:border-orange-500 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  >
                    <FileText className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    {tr(lang, 'Voir mon CV', 'View Resume', 'عرض السيرة الذاتية')}
                  </button>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Interactive 3D Identity Card */}
            <ScrollReveal delay={140} className="lg:col-span-6">
              <InteractiveIdentityCard lang={lang} />
            </ScrollReveal>
          </div>

          {/* 4-Column Summary Strip */}
          <div className="mt-14 grid grid-cols-2 gap-6 border-y border-zinc-200 py-7 sm:grid-cols-4 dark:border-zinc-800">
            {[
              {
                value: String(PROJECTS.length).padStart(2, '0'),
                label: tr(lang, 'Projets & dépôts GitHub', 'Projects & GitHub Repos', 'مشاريع ومستودعات GitHub'),
              },
              {
                value: '05',
                label: tr(
                  lang,
                  'Stack : Angular, Express, MongoDB, Java, UML',
                  'Stack: Angular, Express, MongoDB, Java, UML',
                  'التقنيات: Angular، Express، MongoDB، Java، UML'
                ),
              },
              {
                value: String(SPOKEN_LANGUAGES.length).padStart(2, '0'),
                label: tr(lang, 'Langues pratiquées', 'Spoken Languages', 'لغات متقنة'),
              },
              {
                value: '07',
                label: tr(lang, 'Certifications & formations', 'Certifications & Training', 'شهادات وتكوينات'),
              },
            ].map((stat, idx) => (
              <ScrollReveal key={stat.label} delay={idx * 80}>
                <div className="font-mono-tabular text-2xl font-bold text-zinc-950 sm:text-3xl dark:text-zinc-50">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs leading-snug text-zinc-600 sm:text-sm dark:text-zinc-400">
                  {stat.label}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Marquee Ribbon Divider */}
        <div className="overflow-hidden border-y border-zinc-200 bg-zinc-950 py-3.5 text-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/70">
          <div className="animate-marquee font-mono-tabular items-center gap-8 text-xs uppercase tracking-[0.22em]">
            {Array.from({ length: 6 }).map((_, idx) => (
              <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
                <span>{tr(lang, 'Systèmes Informatiques', 'IT Systems Dev', 'أنظمة المعلومات')}</span>
                <span className="text-orange-400">·</span>
                <span>Angular & Express.js</span>
                <span className="text-orange-400">·</span>
                <span>Java & UML</span>
                <span className="text-orange-400">·</span>
                <span>MongoDB</span>
                <span className="text-orange-400">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Three.js 3D Systems Architecture */}
        <ScrollReveal>
          <ThreeSystemsScene lang={lang} />
        </ScrollReveal>

        {/* Projects Bento Grid */}
        <section id="projets" className="mx-auto max-w-6xl px-6 py-24">
          <ScrollReveal className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
                {tr(lang, 'Laboratoire & Réalisations', 'Selected Works', 'الأعمال والمشاريع')}
              </p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
                {tr(lang, 'Projets Interactifs', 'Interactive Projects', 'المشاريع التفاعلية')}
              </h2>
            </div>

            {/* Segmented Filter Tabs */}
            <div className="flex flex-wrap gap-1 self-start rounded-lg border border-slate-200 bg-white p-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)] md:self-auto dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
              {(['all', 'github', 'games', 'productivity', 'lab'] as ProjectCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                    filter === cat
                      ? 'bg-orange-400 font-semibold text-zinc-950'
                      : 'text-slate-600 hover:text-slate-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                  }`}
                >
                  {CATEGORY_LABELS[cat][lang]}
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* Search Bar above Bento Grid */}
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-md">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
              <input
                type="text"
                value={projectQuery}
                onChange={(e) => setProjectQuery(e.target.value)}
                aria-label={tr(
                  lang,
                  'Rechercher un projet par mot-clé ou technologie',
                  'Search projects by keyword or technology stack',
                  'ابحث عن مشروع حسب الاسم أو التقنية'
                )}
                placeholder={tr(
                  lang,
                  'Filtrer par mot-clé ou stack (React, Electron, Canvas, SVG...)',
                  'Filter by keyword or stack (React, Electron, Canvas, SVG...)',
                  'تصفية بالكلمة المفتاحية أو التقنية (React, Electron, Canvas...)'
                )}
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pe-9 ps-10 text-sm text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] placeholder:text-slate-400 transition-colors focus:border-orange-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:shadow-none dark:placeholder:text-zinc-500"
              />
              {projectQuery && (
                <button
                  type="button"
                  onClick={() => setProjectQuery('')}
                  aria-label={tr(lang, 'Effacer la recherche', 'Clear search', 'مسح البحث')}
                  className="absolute end-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="font-mono-tabular text-xs text-zinc-500 dark:text-zinc-400">
              {tr(
                lang,
                `${filteredProjects.length} / ${PROJECTS.length} projet(s) affiché(s)`,
                `Showing ${filteredProjects.length} of ${PROJECTS.length} projects`,
                `عرض ${filteredProjects.length} من أصل ${PROJECTS.length} مشروع`
              )}
            </div>
          </div>

          {filteredProjects.length > 0 ? (
            <div
              className={`grid gap-6 ${
                filter === 'all' && !normalizedQuery
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filteredProjects.map((project, idx) => {
                const spanWide =
                  filter === 'all' && !normalizedQuery && (idx === 0 || idx === 3 || idx === 4);
                return (
                  <ScrollReveal
                    key={project.id}
                    delay={(idx % 3) * 90}
                    className={spanWide ? 'lg:col-span-2' : 'lg:col-span-1'}
                  >
                    <article className="uiverse-card group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-orange-500/50">
                      <div className="h-52 w-full overflow-hidden border-b border-slate-200/80 dark:border-zinc-800">
                        <ProjectThumbnail id={project.id} />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                            {CATEGORY_LABELS[project.category][lang]} · {project.stack.slice(0, 2).join(' · ')} ·{' '}
                            {project.year}
                          </p>
                          <h3 className="font-display mt-2 text-xl font-bold text-slate-900 dark:text-zinc-50">
                            {project.title[lang]}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-slate-600 dark:text-orange-400">
                            {project.subtitle[lang]}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                            {project.description[lang]}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-zinc-800/80">
                          <span className="font-mono-tabular text-xs text-slate-500 dark:text-zinc-500">
                            {project.stack.join(' / ')}
                          </span>
                          <div className="flex flex-wrap items-center gap-2">
                            {project.liveUrl ? (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-orange-400 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-orange-300"
                              >
                                <Globe className="h-3.5 w-3.5" />
                                {project.liveLabel
                                  ? project.liveLabel[lang]
                                  : tr(lang, 'Voir le site', 'Live Site', 'معاينة الموقع')}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            ) : project.livePending ? (
                              <button
                                type="button"
                                disabled
                                aria-disabled="true"
                                title={tr(
                                  lang,
                                  'Site en cours de développement',
                                  'Site currently in progress',
                                  'الموقع قيد التطوير حالياً'
                                )}
                                className="inline-flex shrink-0 cursor-not-allowed items-center gap-1.5 rounded-lg border border-orange-400/50 bg-orange-400/15 px-3.5 py-2 text-xs font-semibold text-orange-700 dark:border-orange-400/40 dark:bg-orange-400/10 dark:text-orange-300"
                              >
                                <Globe className="h-3.5 w-3.5" />
                                {project.liveLabel
                                  ? project.liveLabel[lang]
                                  : tr(lang, 'Bientôt en ligne', 'Coming Soon', 'قريباً')}
                              </button>
                            ) : null}
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-500 hover:text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-orange-400"
                              >
                                <Github className="h-3.5 w-3.5" />
                                {project.actionLabel[lang]}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <button
                                type="button"
                                onClick={() => project.sandboxId && setActiveSandbox(project.sandboxId)}
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-500 hover:text-white dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-orange-400"
                              >
                                <Play className="h-3.5 w-3.5" />
                                {project.actionLabel[lang]}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/70 px-6 py-14 text-center dark:border-zinc-800 dark:bg-zinc-950/60">
              <Search className="mb-3 h-7 w-7 text-orange-500" />
              <p className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
                {tr(
                  lang,
                  'Aucun projet ne correspond à cette recherche.',
                  'No projects match your current filter.',
                  'لا توجد مشاريع مطابقة لبحثك.'
                )}
              </p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {tr(
                  lang,
                  'Essayez un autre mot-clé (ex. Canvas, SVG, Minimax, Timer) ou réinitialisez les filtres.',
                  'Try another keyword (e.g. Canvas, SVG, Minimax, Timer) or reset filters.',
                  'جرّب كلمة أخرى (مثل Canvas، SVG، Timer) أو أعد ضبط التصفية.'
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setProjectQuery('');
                  setFilter('all');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-orange-400 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-orange-300"
              >
                {tr(lang, 'Afficher tous les projets', 'Reset all filters', 'إظهار جميع المشاريع')}
              </button>
            </div>
          )}
        </section>

        {/* Experience Timeline */}
        <section
          id="parcours"
          className="border-t border-slate-200 bg-slate-100/75 py-24 dark:border-zinc-800 dark:bg-zinc-900/30"
        >
          <div className="mx-auto max-w-6xl px-6">
            <ScrollReveal className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
                  {tr(lang, 'Parcours & Stages', 'Experience & Education', 'المسار والخبرات')}
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
                  {tr(lang, 'Expériences Professionnelles', 'Experience Timeline', 'الخبرات المهنية والتكوينية')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowCv(true)}
                className="inline-flex w-fit items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-orange-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              >
                <FileText className="h-3.5 w-3.5 text-orange-500" />
                {tr(lang, 'Consulter le CV complet', 'Open Full Resume', 'فتح السيرة الذاتية كاملة')}
              </button>
            </ScrollReveal>

            <div className="divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
              {EXPERIENCES.map((exp, idx) => (
                <ScrollReveal
                  key={`${exp.organization}-${exp.period.fr}`}
                  delay={idx * 80}
                  className="grid gap-4 py-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <div className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      {exp.period[lang]}
                    </div>
                    <div className="font-display mt-1 text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      {exp.organization}
                    </div>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {exp.role[lang]}
                    </h3>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {exp.highlights[lang].map((item) => (
                        <li key={item}>— {item}</li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Spoken Languages */}
        <section id="competences" className="mx-auto max-w-6xl px-6 py-24">
          <ScrollReveal className="mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
              {tr(lang, 'Savoir-faire Technique', 'Capabilities', 'القدرات التقنية')}
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
              {tr(lang, 'Compétences & Langues', 'Skills & Languages', 'المهارات واللغات')}
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <SkillsRadarChart lang={lang} dark={dark} />
          </ScrollReveal>

          <div className="grid gap-6 lg:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <ScrollReveal key={group.title.fr} delay={idx * 100} className="h-full">
                <div className="uiverse-card h-full rounded-2xl border border-zinc-200 bg-white p-7 dark:border-zinc-800 dark:bg-zinc-950">
                  <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {group.title[lang]}
                  </h3>
                  <div className="mt-6 space-y-5">
                    {group.items.map((skill) => (
                      <div key={skill.name.fr} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-medium text-zinc-800 dark:text-zinc-200">
                            {skill.name[lang]}
                          </span>
                          <span className="font-mono-tabular text-xs text-zinc-500">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                          <div
                            style={{ width: `${skill.level}%` }}
                            className="h-full rounded-full bg-orange-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={100} className="mt-8">
            {/* Spoken Languages */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_6px_18px_-10px_rgba(15,23,42,0.09)] dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                <Languages className="h-4 w-4 text-orange-500" />
                {tr(lang, 'Langues Parlées', 'Spoken Languages', 'اللغات المتداولة')}
              </div>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {SPOKEN_LANGUAGES.map((sp) => (
                  <div key={sp.name.fr} className="flex items-center justify-between py-2.5 text-sm">
                    <span className="font-medium text-zinc-900 dark:text-zinc-100">
                      {sp.name[lang]}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400">{sp.note[lang]}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <ScrollReveal className="space-y-6 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:text-orange-400">
                  {tr(lang, 'Contact', 'Contact', 'التواصل')}
                </p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
                  {tr(lang, 'Travaillons ensemble', 'Let’s Work Together', 'لنعمل معاً')}
                </h2>
              </div>

              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {tr(
                  lang,
                  'Disponible pour des opportunités de stage, collaborations en développement de systèmes informatiques, architectures Angular/Express ou projets Java.',
                  'Available for internships, IT systems development collaborations, Angular/Express architectures, and Java software projects.',
                  'متاحة لفرص التربّص والتعاون في تطوير أنظمة المعلومات وهندسة تطبيقات Angular/Express ومشاريع Java.'
                )}
              </p>

              <div className="space-y-4 border-t border-zinc-200 pt-6 text-sm dark:border-zinc-800">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="uiverse-link flex w-fit items-center gap-3 text-zinc-800 transition-colors hover:text-orange-600 dark:text-zinc-200 dark:hover:text-orange-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-link flex w-fit items-center gap-3 text-zinc-800 transition-colors hover:text-orange-600 dark:text-zinc-200 dark:hover:text-orange-400"
                >
                  <Github className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>{PROFILE.githubHandle} — GitHub</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="uiverse-link flex w-fit items-center gap-3 text-zinc-800 transition-colors hover:text-orange-600 dark:text-zinc-200 dark:hover:text-orange-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-orange-500" />
                  <span className="font-mono-tabular">{PROFILE.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
                  <MapPin className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>{PROFILE.location[lang]}</span>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120} className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="space-y-5 rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_6px_18px_-10px_rgba(15,23,42,0.09)] sm:p-8 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      {tr(lang, 'Nom complet', 'Full Name', 'الاسم الكامل')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      maxLength={100}
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                      placeholder={tr(lang, 'Votre nom', 'Your name', 'اسمك')}
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-orange-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      {tr(lang, 'Email', 'Email', 'البريد الإلكتروني')}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      maxLength={254}
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                      placeholder={tr(lang, 'nom@exemple.com', 'name@example.com', 'name@example.com')}
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-orange-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    {tr(lang, 'Message', 'Message', 'الرسالة')}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    maxLength={2000}
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                    placeholder={tr(
                      lang,
                      'Décrivez votre projet ou votre proposition...',
                      'Tell me about your project or inquiry...',
                      'اكتب تفاصيل مشروعك أو رسالتك...'
                    )}
                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-orange-500 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                {formStatus === 'error' && (
                  <p className="text-xs font-medium text-red-600 dark:text-red-400">{formError}</p>
                )}

                {formStatus === 'sent' && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-800 dark:text-emerald-300">
                    <span>
                      {tr(
                        lang,
                        'Merci ! Votre message est prêt. Vous pouvez aussi écrire directement par e-mail.',
                        'Thank you! Message recorded. You can also send directly via your mail client.',
                        'شكراً لك! تم تسجيل رسالتك ويمكنك أيضاً مراسلتي مباشرة عبر البريد الإلكتروني.'
                      )}
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-semibold underline"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="inline-flex items-center gap-2 rounded-lg bg-orange-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-orange-300 disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" />
                    {formStatus === 'sending'
                      ? tr(lang, 'Envoi...', 'Sending...', 'جارٍ الإرسال...')
                      : tr(lang, 'Envoyer le message', 'Send Message', 'إرسال الرسالة')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCv(true)}
                    className="text-xs font-medium text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100"
                  >
                    {tr(lang, 'Voir / Imprimer le CV (PDF)', 'View / Save Resume (PDF)', 'عرض / حفظ السيرة الذاتية (PDF)')}
                  </button>
                </div>
              </form>
            </ScrollReveal>
          </div>
        </section>
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-zinc-200 py-8 dark:border-zinc-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row dark:text-zinc-400">
          <span>
            © 2026 Neurova Space ·{' '}
            {tr(
              lang,
              'Créé par Boukrayaa Naouras',
              'Created by Boukrayaa Naouras',
              'من إنشاء Boukrayaa Naouras'
            )}
          </span>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-link inline-flex items-center gap-1.5 text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <span>
              {PROFILE.location[lang]}
            </span>
          </div>
        </div>
      </footer>

      {/* Interactive Sandbox Modal */}
      {activeProject && activeSandbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sandbox-modal-title"
          onClick={() => setActiveSandbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
              <div>
                <p className="text-xs font-medium text-orange-600 dark:text-orange-400">
                  {CATEGORY_LABELS[activeProject.category][lang]} · {activeProject.year}
                </p>
                <h3
                  id="sandbox-modal-title"
                  className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50"
                >
                  {activeProject.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSandbox(null)}
                aria-label={tr(lang, 'Fermer la fenêtre', 'Close dialog', 'إغلاق النافذة')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">{renderSandbox(activeSandbox)}</div>
          </div>
        </div>
      )}

      {/* Interactive Printable CV Modal */}
      <CvModal open={showCv} onClose={() => setShowCv(false)} lang={lang} />

      {/* Scroll-to-Top Floating Arrow */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={tr(lang, 'Revenir en haut de la page', 'Scroll back to top', 'العودة إلى الأعلى')}
        title={tr(lang, 'Haut de page', 'Back to top', 'العودة إلى الأعلى')}
        className={`fixed bottom-6 end-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange-500/60 bg-orange-400 text-zinc-950 shadow-lg shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 print:hidden dark:border-orange-400/60 dark:bg-zinc-900 dark:text-orange-400 dark:shadow-black/50 dark:hover:bg-orange-400 dark:hover:text-zinc-950 ${
          showScrollTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
