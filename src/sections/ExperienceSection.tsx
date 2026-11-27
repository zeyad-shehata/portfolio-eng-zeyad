import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, HardDrive, MonitorCog, Wrench } from 'lucide-react';
import { EXPERIENCE } from '../data/experience';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SectionHeading';

export const ExperienceSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="experience" className="py-20 sm:py-28 relative border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === 'ar' ? 'الخبرة العملية' : 'PROFESSIONAL EXPERIENCE'}
          title={
            lang === 'ar'
              ? 'خبرة تقنية حقيقية في تشخيص الأنظمة والدعم الفني.'
              : 'Real-world systems troubleshooting & hands-on IT operations.'
          }
          accent="gold"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl glass-panel p-6 sm:p-8 lg:p-10 relative overflow-hidden"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/10">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-gold-eng uppercase tracking-wider">
                <MonitorCog className="w-4 h-4" />
                <span>{t(EXPERIENCE.type)}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {t(EXPERIENCE.role)}
              </h3>
              <p className="text-sm sm:text-base text-slate-400">{t(EXPERIENCE.organization)}</p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-eng/10 border border-gold-eng/30 text-gold-eng font-mono text-xs sm:text-sm font-semibold">
              <Clock className="w-4 h-4" />
              <span>{t(EXPERIENCE.duration)}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 pt-6">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t(EXPERIENCE.summary)}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                  <HardDrive className="w-5 h-5 text-cyan-ice mb-2" />
                  <div className="text-xs font-semibold text-white">
                    {lang === 'ar' ? 'العتاد وأنظمة التشغيل' : 'Hardware & OS'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {lang === 'ar' ? 'تشخيص وصيانة ميدانية' : 'Hands-on diagnostics'}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3.5">
                  <Wrench className="w-5 h-5 text-gold-eng mb-2" />
                  <div className="text-xs font-semibold text-white">
                    {lang === 'ar' ? 'حل المشكلات الحية' : 'Live Troubleshooting'}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {lang === 'ar' ? 'دعم فني موثوق' : 'Operational reliability'}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h4 className="font-mono text-xs uppercase tracking-widest text-slate-400 mb-4">
                {lang === 'ar' ? 'المسؤوليات والمهارات المطبّقة' : 'Core Operational Scope'}
              </h4>
              <ul className="grid sm:grid-cols-2 gap-3">
                {EXPERIENCE.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl bg-white/[0.025] border border-white/5 p-3.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold-eng shrink-0 mt-0.5" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
