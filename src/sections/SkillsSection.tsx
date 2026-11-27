import React from 'react';
import { motion } from 'framer-motion';
import { SKILL_GROUPS } from '../data/skills';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SectionHeading';

export const SkillsSection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section id="skills" className="py-20 sm:py-28 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === 'ar' ? 'الخريطة التقنية' : 'TECHNICAL SKILLS MAP'}
          title={
            lang === 'ar'
              ? 'تقنيات مُثبتة بالمشاريع — بدون نسب مئوية وهمية.'
              : 'Proven through real projects — no arbitrary skill bars.'
          }
          subtitle={
            lang === 'ar'
              ? 'كل تقنية هنا مرتبطة مباشرة بالمشروع أو التجربة العملية التي استُخدمت فيها.'
              : 'Every technology below is mapped directly to the real software, infrastructure, or academic work where it was applied.'
          }
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
              className="rounded-2xl glass-panel p-5 sm:p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="font-display font-semibold text-white text-base sm:text-lg">
                  {t(group.title)}
                </h3>
                <span className="font-mono text-xs text-cyan-ice">0{idx + 1}</span>
              </div>

              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item.name} className="space-y-1">
                    <div className="text-sm font-medium text-slate-100">{item.name}</div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.usedIn.map((proj) => (
                        <span
                          key={proj}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-slate-400"
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
