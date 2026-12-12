import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const PROJECT_COVERS: Record<string, string> = {
  'rovi-kitchen': '/assets/projects/rovi-kitchen.jpg',
  'serpantinum-linux': '/assets/projects/serpantinum-linux.jpg',
  calmera: '/assets/projects/calmera-commerce.jpg',
  'cv-embedded': '/assets/projects/cv-robotics.jpg',
  'robotics-championship': '/assets/projects/cv-robotics.jpg',
};

/**
 * Editorial Polaroid Dossier Case Study Sheet.
 * Crafted in the portfolio's crisp daylight paper + ink + yellow-sneaker accent language.
 */
export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  const coverImg = project ? PROJECT_COVERS[project.id] : undefined;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-[#102036]/55 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-white text-[#111318] shadow-[0_32px_90px_-20px_rgba(10,21,38,0.45)] border border-white"
          >
            {/* Top Editorial Polaroid Header */}
            <div className="px-5 sm:px-9 pt-6 sm:pt-8 pb-6 bg-gradient-to-b from-[#E5F2FE] via-[#F2F8FF] to-white border-b border-[#111318]/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="font-mono text-[11px] font-bold text-[#111318] px-2.5 py-0.5 rounded-full bg-[#FACC15]">
                      {project.code}
                    </span>
                    <span className="text-xs font-medium text-[#475569] px-2.5 py-0.5 rounded-full bg-white border border-[#111318]/10">
                      {t(project.status)}
                    </span>
                    {project.commitRef && (
                      <span className="font-mono text-[11px] text-[#64748B]">
                        git:{project.commitRef}
                      </span>
                    )}
                  </div>

                  <h3
                    id="case-study-title"
                    className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.035em] text-[#111318] leading-tight"
                  >
                    {t(project.title)}
                  </h3>
                  {project.tagline && (
                    <p className="text-xs sm:text-sm text-[#4A5565] font-medium mt-1.5">
                      {t(project.tagline)}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 w-10 h-10 rounded-full bg-white hover:bg-[#111318] text-[#111318] hover:text-white border border-[#111318]/10 shadow-sm flex items-center justify-center transition-colors"
                  aria-label={lang === 'ar' ? 'إغلاق دراسة الحالة' : 'Close case study'}
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Optional Polaroid Cover Preview */}
              {coverImg && (
                <div className="mt-5 bg-white p-2 rounded-2xl shadow-polaroid border border-[#111318]/6">
                  <div className="aspect-[16/8.5] w-full rounded-xl overflow-hidden bg-slate-900">
                    <img
                      src={coverImg}
                      alt={t(project.title)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Clean Editorial Paper Content */}
            <div className="px-5 sm:px-9 py-7 space-y-7 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
              {/* Challenge & Solution side-by-side */}
              <div className="grid sm:grid-cols-2 gap-6 pb-6 border-b border-[#111318]/10">
                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-2">
                    {lang === 'ar' ? '01 · التحدي' : '01 · THE CHALLENGE'}
                  </h4>
                  <p className="text-sm text-[#334155]">{t(project.caseStudy.challenge)}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-2">
                    {lang === 'ar' ? '02 · الحل الهندسي' : '02 · THE SOLUTION'}
                  </h4>
                  <p className="text-sm text-[#334155]">{t(project.caseStudy.solution)}</p>
                </div>
              </div>

              {/* Architecture & Implementation */}
              <div className="pb-6 border-b border-[#111318]/10">
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-3.5">
                  {lang === 'ar' ? '03 · المعمارية والتنفيذ' : '03 · ARCHITECTURE & IMPLEMENTATION'}
                </h4>
                <ul className="space-y-2.5">
                  {project.caseStudy.architecture.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-[#1E293B]">
                      <CheckCircle2 className="w-4 h-4 text-[#111318] shrink-0 mt-1" />
                      <span>{t(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contribution & Verified Results */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#F8FBFF] border border-[#111318]/8 p-4">
                  <h4 className="font-display font-bold text-[#111318] text-sm mb-1.5">
                    {lang === 'ar' ? 'مساهمة زياد' : "Zeyad's Contribution"}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#475569]">{t(project.caseStudy.contribution)}</p>
                </div>
                <div className="rounded-2xl bg-[#F8FBFF] border border-[#111318]/8 p-4">
                  <h4 className="font-display font-bold text-[#111318] text-sm mb-1.5">
                    {lang === 'ar' ? 'النتائج الموثّقة' : 'Verified Status & Results'}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#475569]">{t(project.caseStudy.verifiedResults)}</p>
                </div>
              </div>

              {/* Stack Tags */}
              <div>
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-2.5">
                  {lang === 'ar' ? 'التقنيات المستخدمة' : 'TECH STACK'}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#111318]/[0.06] text-[#111318]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveNote && (
                <p className="text-xs text-[#5E6875] bg-[#F8FBFF] border border-[#111318]/8 rounded-xl px-4 py-3">
                  {t(project.liveNote)}
                </p>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-5 sm:px-9 py-4 bg-[#F8FBFF] border-t border-[#111318]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[42px] px-5 rounded-full bg-[#111318] text-white hover:bg-[#272E3B] font-semibold text-xs sm:text-sm transition-colors shadow-sm"
                  >
                    <span>{lang === 'ar' ? 'زيارة الرابط المباشر' : 'Open Live Site'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#FACC15]" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full bg-white hover:bg-slate-100 border border-[#111318]/12 text-[#111318] font-semibold text-xs sm:text-sm transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'مستودع GitHub' : 'View Repository'}</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-4 rounded-full text-xs sm:text-sm font-medium text-[#5E6875] hover:text-[#111318] hover:bg-black/5 transition-colors"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
