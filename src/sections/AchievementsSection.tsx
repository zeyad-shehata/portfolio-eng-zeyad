import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, Cloud, Code2, Cpu, GraduationCap, Terminal, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/experience';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeading } from '../components/SectionHeading';

export const AchievementsSection: React.FC = () => {
  const { lang, t } = useLanguage();

  const iconFor = (id: string) => {
    switch (id) {
      case 'robotics-banha':
        return <Trophy className="w-6 h-6 text-gold-eng" />;
      case 'datacamp-scholarship':
        return <GraduationCap className="w-5 h-5 text-cyan-ice" />;
      case 'debugging-race':
        return <Terminal className="w-5 h-5 text-gold-eng" />;
      case 'aws-data-eng':
        return <Cloud className="w-5 h-5 text-cyan-ice" />;
      case 'icpc-problem-solving':
        return <Code2 className="w-5 h-5 text-cyan-ice" />;
      default:
        return <Cpu className="w-5 h-5 text-cyan-ice" />;
    }
  };

  return (
    <section id="achievements" className="py-20 sm:py-28 relative border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={lang === 'ar' ? 'الإنجازات والشهادات' : 'ACHIEVEMENTS & RECOGNITION'}
          title={
            lang === 'ar'
              ? 'إنجازات تنافسية وشهادات معتمدة في الروبوتات والبيانات والخوارزميات.'
              : 'Competitive recognition & verified technical learning.'
          }
          accent="gold"
        />

        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const isHeroAward = Boolean(item.highlight);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                  isHeroAward
                    ? 'lg:col-span-12 bg-gradient-to-br from-[#191510] via-[#12131A] to-[#0B0E17] border border-gold-eng/40 shadow-[0_0_50px_rgba(229,184,105,0.08)]'
                    : 'lg:col-span-6 glass-panel'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                          isHeroAward
                            ? 'bg-gold-eng/15 border border-gold-eng/40'
                            : 'bg-cyan-ice/10 border border-cyan-ice/25'
                        }`}
                      >
                        {iconFor(item.id)}
                      </div>
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                          isHeroAward
                            ? 'bg-gold-eng/15 text-gold-eng border-gold-eng/35 font-semibold'
                            : 'bg-white/5 text-slate-300 border-white/10'
                        }`}
                      >
                        {t(item.badge)}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-slate-500">{item.number}</span>
                  </div>

                  <h3
                    className={`font-display font-bold text-white ${
                      isHeroAward ? 'text-2xl sm:text-3xl' : 'text-xl'
                    }`}
                  >
                    {t(item.title)}
                  </h3>
                  <p className="text-xs sm:text-sm text-gold-eng/90 font-medium mt-1">
                    {t(item.organization)}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                    {t(item.summary)}
                  </p>
                </div>

                <ul
                  className={`mt-5 pt-4 border-t border-white/10 grid gap-2 ${
                    isHeroAward ? 'sm:grid-cols-3' : 'grid-cols-1'
                  }`}
                >
                  {item.details.map((d, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                      {isHeroAward ? (
                        <Award className="w-4 h-4 text-gold-eng shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-cyan-ice shrink-0 mt-0.5" />
                      )}
                      <span>{t(d)}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
