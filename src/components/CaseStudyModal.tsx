import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Layers, ShieldCheck, Wrench, X } from 'lucide-react';
import { ProjectItem } from '../data/types';
import { useLanguage } from '../i18n/LanguageContext';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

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

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1018] border border-white/15 shadow-2xl p-5 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="font-mono text-xs text-cyan-ice px-2.5 py-0.5 rounded-full bg-cyan-ice/10 border border-cyan-ice/25">
                    {project.code}
                  </span>
                  <span className="text-xs font-medium text-slate-300 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10">
                    {t(project.status)}
                  </span>
                  {project.commitRef && (
                    <span className="font-mono text-[11px] text-slate-400">
                      git:{project.commitRef}
                    </span>
                  )}
                </div>
                <h3 id="case-study-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {t(project.title)}
                </h3>
                {project.tagline && (
                  <p className="text-sm text-gold-eng mt-1 font-medium">{t(project.tagline)}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
                aria-label={lang === 'ar' ? 'إغلاق دراسة الحالة' : 'Close case study'}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-6 py-6 text-sm sm:text-base text-slate-300 leading-relaxed">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-ice mb-2">
                    {lang === 'ar' ? 'التحدي' : 'The Challenge'}
                  </h4>
                  <p className="text-sm text-slate-300">{t(project.caseStudy.challenge)}</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-gold-eng mb-2">
                    {lang === 'ar' ? 'الحل الهندسي' : 'The Solution'}
                  </h4>
                  <p className="text-sm text-slate-300">{t(project.caseStudy.solution)}</p>
                </div>
              </div>

              <div>
                <h4 className="flex items-center gap-2 font-display font-semibold text-white mb-3">
                  <Layers className="w-4 h-4 text-cyan-ice" />
                  <span>{lang === 'ar' ? 'المعمارية والتنفيذ' : 'Architecture & Implementation'}</span>
                </h4>
                <ul className="space-y-2">
                  {project.caseStudy.architecture.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-ice shrink-0 mt-0.5" />
                      <span>{t(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <h4 className="flex items-center gap-2 font-display font-semibold text-white text-sm mb-2">
                    <Wrench className="w-4 h-4 text-cyan-ice" />
                    <span>{lang === 'ar' ? 'مساهمة زياد' : "Zeyad's Contribution"}</span>
                  </h4>
                  <p className="text-sm text-slate-300">{t(project.caseStudy.contribution)}</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4">
                  <h4 className="flex items-center gap-2 font-display font-semibold text-white text-sm mb-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>{lang === 'ar' ? 'الحالة والنتائج الموثّقة' : 'Verified Status & Results'}</span>
                  </h4>
                  <p className="text-sm text-slate-300">{t(project.caseStudy.verifiedResults)}</p>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2.5">
                  {lang === 'ar' ? 'التقنيات المستخدمة' : 'Technology Stack'}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveNote && (
                <p className="text-xs text-slate-400 bg-white/[0.02] border border-white/10 rounded-lg px-3.5 py-2.5">
                  {t(project.liveNote)}
                </p>
              )}
            </div>

            {/* Footer Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-cyan-ice text-obsidian font-semibold text-sm hover:bg-sky-300 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'زيارة الرابط المباشر' : 'Open Live Experience'}</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'مستودع GitHub' : 'View Repository'}</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-4 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
