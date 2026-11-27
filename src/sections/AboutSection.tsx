import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Globe2, GraduationCap, Quote } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SectionHeading';

export const AboutSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t(PERSONAL.about.eyebrow)}
          title={t(PERSONAL.about.title)}
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-5 text-slate-300 text-sm sm:text-base leading-relaxed"
          >
            {PERSONAL.about.paragraphs.map((p, i) => (
              <p key={i}>{t(p)}</p>
            ))}

            {/* Central Philosophy Callout */}
            <blockquote className="mt-6 rounded-2xl glass-panel p-5 sm:p-6 border-s-2 border-s-cyan-ice">
              <Quote className="w-5 h-5 text-cyan-ice mb-2 opacity-80" />
              <p className="font-display text-base sm:text-lg font-semibold text-white leading-snug">
                “{t(PERSONAL.centralMessage)}”
              </p>
            </blockquote>
          </motion.div>

          {/* Identity & Languages Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-white font-display font-semibold">
                <GraduationCap className="w-5 h-5 text-cyan-ice" />
                <span>{lang === 'ar' ? 'الملف الأكاديمي والمهني' : 'Verified Profile'}</span>
              </div>
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2.5">
                  <dt className="text-slate-400">{lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}</dt>
                  <dd className="text-white font-medium text-end">{t(PERSONAL.fullName)}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2.5">
                  <dt className="text-slate-400">{lang === 'ar' ? 'الجامعة' : 'University'}</dt>
                  <dd className="text-white font-medium text-end">{t(PERSONAL.education.university)}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2.5">
                  <dt className="text-slate-400">{lang === 'ar' ? 'التخصص' : 'Major'}</dt>
                  <dd className="text-white font-medium text-end">
                    {lang === 'ar' ? 'علوم الذكاء الاصطناعي (AIAS)' : 'AI Science (AIAS)'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/5 pb-2.5">
                  <dt className="text-slate-400">{lang === 'ar' ? 'المستوى الدراسي' : 'Academic Level'}</dt>
                  <dd className="text-cyan-ice font-medium text-end">{t(PERSONAL.education.level)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">{lang === 'ar' ? 'التخرج المتوقع' : 'Graduation'}</dt>
                  <dd className="text-gold-eng font-mono text-end">2027</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-white font-display font-semibold">
                <Globe2 className="w-5 h-5 text-gold-eng" />
                <span>{lang === 'ar' ? 'اللغات' : 'Languages'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {PERSONAL.languages.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-center"
                  >
                    <div className="font-mono text-xs text-cyan-ice mb-1">{item.code}</div>
                    <div className="text-sm font-semibold text-white">{t(item.name)}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{t(item.level)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl glass-panel p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-cyan-ice/10 border border-cyan-ice/25 flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5 text-cyan-ice" />
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {lang === 'ar'
                  ? 'أجمع بين الذكاء الاصطناعي، وهندسة البرمجيات، والخبرة العملية في IT، وريادة الأعمال.'
                  : 'Combining Artificial Intelligence, Software Engineering, practical IT diagnostics, and entrepreneurship.'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
