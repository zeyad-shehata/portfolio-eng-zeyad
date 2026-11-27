import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { JOURNEY_TIMELINE } from '../data/experience';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SectionHeading';

export const EducationJourneySection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <>
      {/* EDUCATION */}
      <section id="education" className="py-20 sm:py-28 relative border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={lang === 'ar' ? 'التعليم الأكاديمي' : 'EDUCATION'}
            title={t(PERSONAL.education.university)}
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-ice/10 border border-cyan-ice/30 text-cyan-ice text-xs font-mono">
                <GraduationCap className="w-4 h-4" />
                <span>{t(PERSONAL.education.level)}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {t(PERSONAL.education.degree)}
              </h3>
              <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-cyan-ice" />
                  {t(PERSONAL.education.university)}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-gold-eng">
                  <Calendar className="w-4 h-4" />
                  {t(PERSONAL.education.expectedGraduation)}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400 mb-3.5">
                <BookOpen className="w-4 h-4 text-cyan-ice" />
                <span>{lang === 'ar' ? 'المقررات والمجالات الأساسية' : 'Core Technical Focus'}</span>
              </h4>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {PERSONAL.education.coursework.map((course, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white/[0.03] border border-white/10 px-3.5 py-2.5 text-sm text-slate-200"
                  >
                    {t(course)}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MY JOURNEY / TIMELINE */}
      <section id="journey" className="py-20 sm:py-28 relative border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={lang === 'ar' ? 'مسيرة التطور الهندسي' : 'MY JOURNEY'}
            title={
              lang === 'ar'
                ? 'من أساسيات البرمجة والدعم الفني إلى بناء المنتجات وتأسيس NOVAIR.'
                : 'From fundamentals & IT diagnostics to shipping products and building NOVAIR.'
            }
          />

          <div className="relative space-y-6 before:hidden sm:before:block sm:before:absolute sm:before:top-2 sm:before:bottom-2 sm:before:start-6 sm:before:w-px sm:before:bg-gradient-to-b sm:before:from-cyan-ice/60 sm:before:via-white/15 sm:before:to-novair-lime/60">
            {JOURNEY_TIMELINE.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative sm:ps-16"
              >
                <div
                  className="hidden sm:flex absolute start-[17px] top-6 w-3.5 h-3.5 rounded-full bg-obsidian border-2 border-cyan-ice shadow-[0_0_14px_rgba(56,189,248,0.65)]"
                  aria-hidden="true"
                />
                <div className="rounded-2xl glass-panel p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-cyan-ice tracking-wider">
                      {t(step.phase)}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {step.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {t(step.title)}
                  </h3>
                  <p className="text-xs sm:text-sm text-gold-eng font-medium mt-0.5">
                    {t(step.subtitle)}
                  </p>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {t(step.description)}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
