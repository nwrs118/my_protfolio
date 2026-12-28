import React, { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Github,
  GraduationCap,
  MapPin,
  RotateCw,
  ShieldCheck,
} from 'lucide-react';
import { Language, PROFILE, tr } from '../data/portfolioData';

interface InteractiveIdentityCardProps {
  lang: Language;
}

export const InteractiveIdentityCard: React.FC<InteractiveIdentityCardProps> = ({ lang }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 35, active: false });
  const [flipped, setFlipped] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 18;
    const rx = (0.5 - py) * 16;
    setTilt({
      rx,
      ry,
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 35, active: false });
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ perspective: '1100px' }}
        className="w-full max-w-[390px]"
      >
        <div
          role="button"
          tabIndex={0}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
          aria-label={tr(
            lang,
            'Carte d’identité interactive — cliquer pour retourner',
            'Interactive identity card — click to flip',
            'بطاقة هوية تفاعلية — انقر للقلب'
          )}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
            transformStyle: 'preserve-3d',
            transition: tilt.active
              ? 'transform 0.12s ease-out'
              : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="relative min-h-[480px] w-full cursor-pointer select-none rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
        >
          {/* FRONT FACE */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="relative flex min-h-[480px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_18px_40px_-16px_rgba(15,23,42,0.14)] dark:border-orange-500/40 dark:bg-[#0D0B12] dark:shadow-[0_0_42px_-10px_rgba(249,115,22,0.38)]"
          >
            {/* Dynamic Holographic Pointer Glare */}
            <div
              style={{
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 138, 0, ${
                  tilt.active ? 0.18 : 0.06
                }), transparent 62%)`,
              }}
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            />

            {/* Top Location & Education Bar */}
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-zinc-600 dark:text-zinc-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-orange-500" />
                  <span className="font-mono-tabular">{PROFILE.location[lang]}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-sky-500" />
                  <span className="font-mono-tabular">ISET Tataouine</span>
                </span>
              </div>
              <div className="mt-3.5 h-px w-full bg-zinc-200/80 dark:bg-zinc-800/90" />
            </div>

            {/* Center Portrait with Soft Neon Aura & IDENTITY Tag */}
            <div className="relative z-10 my-5 flex flex-col items-center text-center">
              <div className="relative">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-orange-500/35 via-orange-400/20 to-sky-400/25 blur-xl" />
                <div className="relative h-44 w-44 overflow-hidden rounded-2xl border border-orange-500/50 bg-zinc-900 shadow-lg sm:h-48 sm:w-48">
                  {!avatarError ? (
                    <img
                      src={PROFILE.avatarPath}
                      alt={PROFILE.fullName}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-orange-400">
                      NB
                    </div>
                  )}
                </div>
                <span className="font-mono-tabular absolute -bottom-2.5 right-2 rounded-md border border-orange-400/40 bg-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-md">
                  IDENTITY
                </span>
              </div>

              <h2 className="font-display mt-5 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {PROFILE.fullName}
              </h2>
              <p className="font-mono-tabular mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                {tr(
                  lang,
                  'DÉVELOPPEUSE SYSTÈMES · ARCHITECTE',
                  'IT SYSTEMS DEVELOPER · BUILDER',
                  'مطوّرة أنظمة معلوماتية · مبرمجة'
                )}
              </p>
            </div>

            {/* Inset Quote Box + Flip Cue */}
            <div className="relative z-10 space-y-3">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/70">
                <p className="font-serif-editorial text-xs italic leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {tr(
                    lang,
                    '« La créativité est le pont entre l’imagination et le code — chaque page blanche devient une nouvelle création. »',
                    '“Creativity is the bridge between imagination and code — turning every blank screen into something new.”',
                    '« الإبداع هو الجسر بين الخيال والبرمجة — حيث تتحول كل شاشة فارغة إلى ابتكار جديد. »'
                  )}
                </p>
                <div className="font-mono-tabular mt-1.5 text-end text-[11px] font-medium text-orange-600 dark:text-orange-400">
                  — {PROFILE.fullName}
                </div>
              </div>

              <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                <span className="font-mono-tabular">ID · NS-DSI-2026</span>
                <span className="inline-flex items-center gap-1 font-medium text-orange-600 dark:text-orange-400">
                  <RotateCw className="h-3 w-3" />
                  {tr(lang, 'Cliquer pour retourner', 'Click to flip', 'انقر للقلب')}
                </span>
              </div>
            </div>
          </div>

          {/* BACK FACE */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_18px_40px_-16px_rgba(15,23,42,0.14)] dark:border-orange-500/40 dark:bg-[#0D0B12] dark:shadow-[0_0_42px_-10px_rgba(249,115,22,0.38)]"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3.5 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-orange-500" />
                  <span className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                    NEUROVA SPACE PASS
                  </span>
                </div>
                <span className="font-mono-tabular rounded border border-orange-500/40 bg-orange-500/10 px-2 py-0.5 text-[10px] font-semibold text-orange-600 dark:text-orange-400">
                  VERIFIED
                </span>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  {tr(lang, 'Spécialité & Stack Cœur', 'Specialty & Core Stack', 'التخصص والتقنيات الأساسية')}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {tr(
                    lang,
                    'Développement des Systèmes Informatiques, modélisation UML, APIs REST & applications web modernes.',
                    'IT Systems Development, UML architecture modeling, REST APIs, and modern full-stack web apps.',
                    'تطوير أنظمة المعلومات، نمذجة UML، واجهات REST API وتطبيقات الويب الحديثة.'
                  )}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {['Angular', 'Express.js', 'MongoDB', 'Java', 'UML', 'Langage C'].map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tabular rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1.5 text-center text-[11px] font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-medium text-zinc-800 transition-colors hover:border-orange-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  <span className="truncate font-mono-tabular">{PROFILE.email}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-orange-600 dark:text-orange-400">
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied
                      ? tr(lang, 'Copié', 'Copied', 'تم النسخ')
                      : tr(lang, 'Copier', 'Copy', 'نسخ')}
                  </span>
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-950 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-orange-500 dark:border-zinc-700"
                >
                  <span className="inline-flex items-center gap-2">
                    <Github className="h-3.5 w-3.5 text-orange-400" />
                    github.com/nwrs118
                  </span>
                  <span className="text-orange-400">↗</span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-zinc-200 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              <span className="font-mono-tabular">{PROFILE.location[lang]}</span>
              <span className="inline-flex items-center gap-1 font-medium text-orange-600 dark:text-orange-400">
                <RotateCw className="h-3 w-3" />
                {tr(lang, 'Face avant', 'Front side', 'الواجهة الأمامية')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
