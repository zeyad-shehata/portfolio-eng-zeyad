import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Mail, MapPin, Printer, X } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { EXPERIENCE, ACHIEVEMENTS } from '../data/experience';
import { SKILL_GROUPS } from '../data/skills';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppIcon } from './CharacterArt';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Editorial Swiss-Print Curriculum Vitae Sheet.
 * Matches the portfolio's crisp daylight sky, pure paper, ink-black typography,
 * and subtle sneaker-yellow accent language — zero generic dark AI card look.
 */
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

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-[#102036]/55 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-white text-[#111318] shadow-[0_32px_90px_-20px_rgba(10,21,38,0.45)] border border-white"
          >
            {/* Soft Daylight Sky Editorial Header Band */}
            <div className="relative px-5 sm:px-9 pt-6 sm:pt-8 pb-6 bg-gradient-to-b from-[#E5F2FE] via-[#F2F8FF] to-white border-b border-[#111318]/10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/90 border border-[#111318]/10 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#475569] mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15] ring-2 ring-[#111318]/20" />
                    {lang === 'ar' ? 'السيرة الذاتية' : 'CURRICULUM VITAE'}
                  </span>
                  <h2
                    id="resume-modal-title"
                    className="font-display font-extrabold text-2xl sm:text-4xl tracking-[-0.035em] text-[#111318]"
                  >
                    {t(PERSONAL.fullName)}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4A5565] font-medium mt-1.5 max-w-xl">
                    {lang === 'ar'
                      ? 'طالب علوم حاسب وذكاء اصطناعي — جامعة الجلالة · مطور Full-Stack وأنظمة · مؤسس NOVAIR'
                      : 'AI & Computer Science Student at Galala University · Full-Stack & Systems Developer · Founder of NOVAIR'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="shrink-0 w-10 h-10 rounded-full bg-white hover:bg-[#111318] text-[#111318] hover:text-white border border-[#111318]/10 shadow-sm flex items-center justify-center transition-colors"
                  aria-label={lang === 'ar' ? 'إغلاق السيرة الذاتية' : 'Close CV'}
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              {/* Clean Contact Strip */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-mono">
                <a
                  href={PERSONAL.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111318] text-white hover:bg-[#25D366] hover:text-[#071422] transition-colors"
                  dir="ltr"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>{PERSONAL.contact.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${PERSONAL.contact.email}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#111318]/10 text-[#111318] hover:border-[#111318]/30 transition-colors"
                  dir="ltr"
                >
                  <Mail className="w-3.5 h-3.5 text-[#5E6875]" />
                  <span>{PERSONAL.contact.email}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 border border-[#111318]/8 text-[#5E6875]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t(PERSONAL.contact.location)}</span>
                </span>
              </div>
            </div>

            {/* Paper Body — Clean Editorial Rules, Zero Boxy AI Slop */}
            <div className="px-5 sm:px-9 py-7 space-y-7 text-sm text-[#334155]">
              {/* Education & Experience Grid */}
              <div className="grid md:grid-cols-2 gap-7 pb-7 border-b border-[#111318]/10">
                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-3">
                    {lang === 'ar' ? '01 · التعليم' : '01 · EDUCATION'}
                  </h3>
                  <div className="font-display font-extrabold text-base text-[#111318]">
                    {t(PERSONAL.education.university)}
                  </div>
                  <div className="text-sm font-medium text-[#334155] mt-0.5">
                    {t(PERSONAL.education.degree)}
                  </div>
                  <div className="inline-flex items-center gap-2 mt-2 px-2.5 py-0.5 rounded-full bg-[#FACC15]/30 text-[#111318] font-mono text-[11px] font-semibold">
                    {t(PERSONAL.education.level)} · {t(PERSONAL.education.expectedGraduation)}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-3">
                    {lang === 'ar' ? '02 · الخبرة العملية' : '02 · EXPERIENCE'}
                  </h3>
                  <div className="flex flex-wrap items-baseline justify-between gap-1">
                    <span className="font-display font-extrabold text-base text-[#111318]">
                      {lang === 'ar' ? 'أخصائي دعم فني IT' : 'IT Support Specialist'}
                    </span>
                    <span className="font-mono text-[11px] text-[#5E6875]">
                      {t(EXPERIENCE.duration)}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[#5E6875] mt-0.5">
                    {t(EXPERIENCE.organization)}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed mt-2">
                    {t(EXPERIENCE.summary)}
                  </p>
                </div>
              </div>

              {/* Awards & Certifications */}
              <div className="pb-7 border-b border-[#111318]/10">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-3.5">
                  {lang === 'ar' ? '03 · الإنجازات والشهادات الموثّقة' : '03 · VERIFIED AWARDS & CERTIFICATIONS'}
                </h3>
                <ul className="divide-y divide-[#111318]/8">
                  {ACHIEVEMENTS.map((a) => (
                    <li
                      key={a.id}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            a.highlight
                              ? 'bg-[#FACC15] text-[#111318]'
                              : 'bg-[#F1F5F9] text-[#475569]'
                          }`}
                        >
                          {a.number}
                        </span>
                        <span className="font-display font-bold text-[#111318] text-sm">
                          {t(a.title)}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#64748B]">
                        {t(a.badge)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Arsenal */}
              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#64748B] mb-3.5">
                  {lang === 'ar' ? '04 · المهارات التقنية' : '04 · TECHNICAL ARSENAL'}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {SKILL_GROUPS.map((group) => (
                    <div
                      key={group.id}
                      className="rounded-2xl bg-[#F8FBFF] border border-[#111318]/8 p-3.5"
                    >
                      <div className="font-display font-bold text-xs text-[#111318] mb-1.5">
                        {t(group.title)}
                      </div>
                      <div className="text-xs text-[#475569] leading-relaxed">
                        {group.items.map((item) => item.name).join(' · ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Clean Editorial Footer Actions */}
            <div className="px-5 sm:px-9 py-4 bg-[#F8FBFF] border-t border-[#111318]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full bg-[#111318] text-white hover:bg-[#272E3B] font-semibold text-xs sm:text-sm transition-colors shadow-sm"
                >
                  <Printer className="w-4 h-4 text-[#FACC15]" />
                  <span>{lang === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}</span>
                </button>
                <a
                  href={PERSONAL.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full bg-white hover:bg-slate-100 border border-[#111318]/12 text-[#111318] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PERSONAL.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-full bg-white hover:bg-slate-100 border border-[#111318]/12 text-[#111318] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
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
