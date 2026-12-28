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
        style={{ perspective: '1200px' }}
        className="w-full max-w-[540px]"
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
          className="relative min-h-[390px] w-full cursor-pointer select-none rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:min-h-[312px]"
        >
          {/* FRONT FACE (Landscape ID Badge) */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_18px_40px_-16px_rgba(15,23,42,0.14)] sm:min-h-[312px] sm:p-6 dark:border-orange-500/40 dark:bg-[#0D0B12] dark:shadow-[0_0_42px_-10px_rgba(249,115,22,0.38)]"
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
              <div className="mt-3 h-px w-full bg-zinc-200/80 dark:bg-zinc-800/90" />
            </div>

            {/* Center Landscape Content: Portrait Left + Identity & Quote Right */}
            <div className="relative z-10 my-4 flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
              <div className="relative shrink-0">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-orange-500/35 via-orange-400/20 to-sky-400/25 blur-xl" />
                <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-orange-500/50 bg-zinc-900 shadow-lg sm:h-36 sm:w-36">
                  {!avatarError ? (
                    <img
                      src={PROFILE.avatarPath}
                      alt="Naouras Boukrayaa"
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
                <span className="font-mono-tabular absolute -bottom-2.5 end-2 rounded-md border border-orange-400/40 bg-orange-600 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white shadow-md">
                  IDENTITY
                </span>
              </div>

              <div className="flex min-w-0 flex-1 flex-col items-center text-center sm:items-start sm:text-start">
                <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-zinc-950 dark:text-white">
                  Naouras Boukrayaa
                </h2>
                <p className="font-mono-tabular mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                  {tr(
                    lang,
                    'DÉVELOPPEUSE SYSTÈMES · ARCHITECTE',
                    'IT SYSTEMS DEVELOPER · BUILDER',
                    'مطوّرة أنظمة معلوماتية · مبرمجة'
                  )}
                </p>

                <div className="mt-3.5 w-full rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-start dark:border-zinc-800 dark:bg-zinc-900/70">
                  <p className="font-serif-editorial text-[11.5px] italic leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {tr(
                      lang,
                      '« La créativité est le pont entre l’imagination et le code — chaque page blanche devient une nouvelle création. »',
                      '“Creativity is the bridge between imagination and code — turning every blank screen into something new.”',
                      '« الإبداع هو الجسر بين الخيال والبرمجة — حيث تتحول كل شاشة فارغة إلى ابتكار جديد. »'
                    )}
                  </p>
                  <div className="font-mono-tabular mt-1 text-end text-[10px] font-medium text-orange-600 dark:text-orange-400">
                    — Naouras Boukrayaa
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom ID & Flip Cue */}
            <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
              <span className="font-mono-tabular">ID · NS-DSI-2026</span>
              <span className="inline-flex items-center gap-1 font-medium text-orange-600 dark:text-orange-400">
                <RotateCw className="h-3 w-3" />
                {tr(lang, 'Cliquer pour retourner', 'Click to flip', 'انقر للقلب')}
              </span>
            </div>
          </div>

          {/* BACK FACE (Landscape Pass) */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_2px_6px_rgba(15,23,42,0.05),0_18px_40px_-16px_rgba(15,23,42,0.14)] sm:p-6 dark:border-orange-500/40 dark:bg-[#0D0B12] dark:shadow-[0_0_42px_-10px_rgba(249,115,22,0.38)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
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

              <div className="mt-4 grid items-center gap-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
                    {tr(lang, 'Spécialité & Stack Cœur', 'Specialty & Core Stack', 'التخصص والتقنيات الأساسية')}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {tr(
                      lang,
                      'Développement des Systèmes Informatiques, modélisation UML, APIs REST & apps web modernes.',
                      'IT Systems Development, UML modeling, REST APIs, and modern full-stack web apps.',
                      'تطوير أنظمة المعلومات، نمذجة UML، واجهات REST API وتطبيقات الويب الحديثة.'
                    )}
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    {['Angular', 'Express.js', 'MongoDB', 'Java', 'UML', 'Langage C'].map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tabular rounded-lg border border-zinc-200 bg-zinc-50 px-1.5 py-1 text-center text-[10.5px] font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 sm:col-span-5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex w-full flex-col items-start gap-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2.5 text-start text-xs font-medium text-zinc-800 transition-colors hover:border-orange-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  >
                    <span className="inline-flex w-full items-center justify-between text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <span>Email</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-orange-600 dark:text-orange-400">
                        {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                        {copied
                          ? tr(lang, 'Copié', 'Copied', 'تم')
                          : tr(lang, 'Copier', 'Copy', 'نسخ')}
                      </span>
                    </span>
                    <span className="w-full truncate font-mono-tabular text-[11px]">{PROFILE.email}</span>
                  </button>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-950 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:border-orange-500 dark:border-zinc-700"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <Github className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                      <span className="truncate">github.com/nwrs118</span>
                    </span>
                    <span className="text-orange-400">↗</span>
                  </a>
                </div>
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
