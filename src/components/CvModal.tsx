import React, { useEffect } from 'react';
import {
  Github,
  Mail,
  MapPin,
  Phone,
  Printer,
  X,
} from 'lucide-react';
import { CV_DATA, Language, PROFILE, tr } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export const CvModal: React.FC<CvModalProps> = ({ open, onClose, lang }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
      className="cv-print-overlay fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="cv-print-shell flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        {/* Top Modal Action Bar (hidden on print) */}
        <div className="cv-no-print flex items-center justify-between gap-4 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
          <div>
            <h2
              id="cv-modal-title"
              className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50"
            >
              {tr(
                lang,
                'Curriculum Vitae — Nawress Boukaraya',
                'Resume — Nawress Boukaraya',
                'السيرة الذاتية — نورس بوكراية'
              )}
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {CV_DATA.headline[lang]}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-600"
            >
              <Printer className="h-3.5 w-3.5" />
              {tr(lang, 'Enregistrer en PDF', 'Print / Save PDF', 'حفظ / طباعة PDF')}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={tr(lang, 'Fermer', 'Close', 'إغلاق')}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Two-Column CV Document */}
        <div className="overflow-y-auto bg-zinc-100/70 p-4 sm:p-6 dark:bg-zinc-900/50 cv-scroll-reset">
          <article className="cv-print-root mx-auto grid max-w-[900px] overflow-hidden rounded-xl border border-zinc-200 bg-white text-zinc-900 shadow-sm md:grid-cols-12">
            {/* Left Slate-Navy Sidebar */}
            <aside className="flex flex-col gap-6 bg-[#13293D] p-6 text-slate-100 md:col-span-4">
              <div className="flex flex-col items-center text-center">
                <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-white/25 bg-slate-200 shadow-md">
                  <img
                    src={PROFILE.avatarPath}
                    alt={PROFILE.fullName}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
                <h3 className="font-display mt-4 text-xl font-bold uppercase tracking-wide text-white">
                  {CV_DATA.fullName}
                </h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-400">
                  {CV_DATA.headline[lang]}
                </p>
              </div>

              {/* Contact */}
              <div className="border-t border-white/15 pt-4">
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-400">
                  {tr(lang, 'Contact', 'Contact', 'التواصل')}
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <span className="font-mono-tabular">{PROFILE.phone}</span>
                  </li>
                  <li className="flex items-center gap-2.5 break-all">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <span>{PROFILE.email}</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <span>{PROFILE.location[lang]}</span>
                  </li>
                  <li className="flex items-center gap-2.5 break-all">
                    <Github className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      github.com/nwrs118
                    </a>
                  </li>
                </ul>
              </div>

              {/* Technical Skills */}
              <div className="border-t border-white/15 pt-4">
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-400">
                  {tr(lang, 'Compétences techniques', 'Technical skills', 'المهارات التقنية')}
                </h4>
                <div className="space-y-2.5 text-xs leading-relaxed">
                  {CV_DATA.technicalSkills.map((group) => (
                    <div key={group.label.fr}>
                      <div className="font-semibold text-white">{group.label[lang]}</div>
                      <div className="text-slate-300">{group.items}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div className="border-t border-white/15 pt-4">
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-400">
                  {tr(lang, 'Compétences transversales', 'Soft skills', 'المهارات الشخصية')}
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {CV_DATA.softSkills[lang].map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-400" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Languages */}
              <div className="border-t border-white/15 pt-4">
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-orange-400">
                  {tr(lang, 'Langues', 'Languages', 'اللغات')}
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-200">
                  {CV_DATA.languages.map((l) => (
                    <li key={l.name.fr} className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-white">{l.name[lang]}</span>
                      <span className="text-slate-300">{l.level[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Right Main Content Column */}
            <div className="flex flex-col gap-5 p-6 sm:p-7 md:col-span-8">
              {/* Profile */}
              <section>
                <h4 className="border-b-2 border-[#13293D] pb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#13293D]">
                  {tr(lang, 'Profil', 'Profile', 'نبذة عني')}
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-700">
                  {CV_DATA.profile[lang]}
                </p>
              </section>

              {/* Education */}
              <section>
                <h4 className="border-b-2 border-[#13293D] pb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#13293D]">
                  {tr(lang, 'Formation', 'Education', 'التكوين الأكاديمي')}
                </h4>
                <div className="mt-2.5">
                  <div className="text-xs font-bold text-zinc-900">
                    {CV_DATA.education.period[lang]} · {CV_DATA.education.school}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-700">
                    {CV_DATA.education.degree[lang]}
                  </p>
                </div>
              </section>

              {/* Experience */}
              <section>
                <h4 className="border-b-2 border-[#13293D] pb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#13293D]">
                  {tr(lang, 'Expérience', 'Experience', 'الخبرة المهنية')}
                </h4>
                <div className="mt-2.5 space-y-1">
                  <div className="text-xs font-bold text-zinc-900">
                    {CV_DATA.experience.title[lang]}
                  </div>
                  <p className="text-xs text-zinc-700">
                    {CV_DATA.experience.summary[lang]}
                  </p>
                </div>
              </section>

              {/* Projects */}
              <section>
                <h4 className="border-b-2 border-[#13293D] pb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#13293D]">
                  {tr(lang, 'Projets', 'Projects', 'المشاريع')}
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {CV_DATA.projects.map((proj) => (
                    <li key={proj.title.fr}>
                      <div className="text-xs font-bold text-zinc-900">
                        {proj.title[lang]}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-700">
                        {proj.detail[lang]}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Activities */}
              <section>
                <h4 className="border-b-2 border-[#13293D] pb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#13293D]">
                  {tr(lang, 'Activités', 'Activities', 'الأنشطة')}
                </h4>
                <div className="mt-2.5">
                  <div className="text-xs font-bold text-zinc-900">
                    {CV_DATA.activities.title[lang]}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-700">
                    {CV_DATA.activities.detail[lang]}
                  </p>
                </div>
              </section>

              {/* Certifications & Workshops */}
              <section>
                <h4 className="border-b-2 border-[#13293D] pb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#13293D]">
                  {tr(lang, 'Certifications & Formations', 'Certifications & Training', 'الشهادات والتكوينات')}
                </h4>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-700">
                  {CV_DATA.certifications[lang].map((cert) => (
                    <li key={cert} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-orange-500" aria-hidden="true" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Internship Objective */}
              <section>
                <h4 className="border-b-2 border-[#13293D] pb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#13293D]">
                  {tr(lang, 'Objectif de stage', 'Internship Objective', 'هدف التربّص')}
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-700">
                  {CV_DATA.objective[lang]}
                </p>
              </section>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
