import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FileText, Printer, X } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { EXPERIENCE, ACHIEVEMENTS } from '../data/experience';
import { useLanguage } from '../i18n/LanguageContext';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0D1018] border border-white/15 shadow-2xl p-5 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs text-cyan-ice uppercase tracking-wider mb-1">
                  <FileText className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'السيرة الذاتية الموثّقة' : 'VERIFIED CURRICULUM VITAE'}</span>
                </div>
                <h2 id="resume-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {t(PERSONAL.fullName)}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">
                  {lang === 'ar'
                    ? 'طالب علوم حاسب وذكاء اصطناعي — جامعة الجلالة | مطور برمجيات ومؤسس NOVAIR'
                    : 'Computer Science & Artificial Intelligence Student — Galala University | Software Developer & Founder of NOVAIR'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white shrink-0"
                aria-label="Close CV"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 space-y-6 text-sm text-slate-300 leading-relaxed">
              {/* Contact Strip */}
              <div className="flex flex-wrap gap-3 font-mono text-xs text-slate-300 bg-white/[0.03] border border-white/10 rounded-xl p-3.5">
                <span>{PERSONAL.contact.email}</span>
                <span>•</span>
                <span dir="ltr">+20 109 435 8434</span>
                <span>•</span>
                <span>github.com/zeyad-shehata</span>
                <span>•</span>
                <span>Egypt</span>
              </div>

              {/* Education */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-ice mb-2">
                  {lang === 'ar' ? 'التعليم' : 'Education'}
                </h3>
                <div className="rounded-xl bg-white/[0.025] border border-white/10 p-4">
                  <div className="font-display font-semibold text-white">
                    {t(PERSONAL.education.university)} — {t(PERSONAL.education.degree)}
                  </div>
                  <div className="text-xs text-gold-eng mt-1">
                    {t(PERSONAL.education.level)} • {t(PERSONAL.education.expectedGraduation)}
                  </div>
                </div>
              </div>

              {/* Experience */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-ice mb-2">
                  {lang === 'ar' ? 'الخبرة العملية' : 'Experience'}
                </h3>
                <div className="rounded-xl bg-white/[0.025] border border-white/10 p-4 space-y-2">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="font-display font-semibold text-white">{t(EXPERIENCE.role)}</span>
                    <span className="font-mono text-xs text-gold-eng">{t(EXPERIENCE.duration)}</span>
                  </div>
                  <div className="text-xs text-slate-400">{t(EXPERIENCE.organization)}</div>
                  <p className="text-xs sm:text-sm text-slate-300">{t(EXPERIENCE.summary)}</p>
                </div>
              </div>

              {/* Certifications & Awards */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-ice mb-2">
                  {lang === 'ar' ? 'الإنجازات والشهادات' : 'Awards & Certifications'}
                </h3>
                <ul className="space-y-2">
                  {ACHIEVEMENTS.map((a) => (
                    <li key={a.id} className="rounded-lg bg-white/[0.02] border border-white/5 px-3.5 py-2.5 flex flex-wrap justify-between gap-2">
                      <span className="font-medium text-white">{t(a.title)}</span>
                      <span className="font-mono text-[11px] text-slate-400">{t(a.badge)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Stack */}
              <div>
                <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-ice mb-2">
                  {lang === 'ar' ? 'المهارات الأساسية' : 'Core Technical Skills'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Python • C++23 • C# / .NET • TypeScript • JavaScript • SQL • Bash • React • Vue.js • Vite • Flask • FastAPI • Firebase Firestore • PostgreSQL • Redis • Docker • AWS Athena &amp; Glue • Machine Learning • Computer Vision (Body/Hand Tracking) • Pytest • Vitest • Linux / Hyprland • Qt6/QML • Arduino
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-cyan-ice text-obsidian font-semibold text-sm hover:bg-sky-300 transition-colors"
                >
                  <Printer className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'طباعة / حفظ كـ PDF' : 'Print / Save PDF'}</span>
                </button>
                <a
                  href={PERSONAL.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white text-sm font-medium transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] px-4 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/5"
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
