import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronDown, Cpu, GraduationCap, Rocket, Terminal } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { useLanguage } from '../i18n/LanguageContext';
import { MicrochipSketchSvg, RetroWindowSketchSvg } from '../components/CharacterArt';

export const AboutSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const highlights = [
    {
      icon: Rocket,
      label: lang === 'ar' ? 'مؤسس NOVAIR' : 'Founder of NOVAIR',
      sub: 'novair-agency.com',
    },
    {
      icon: Award,
      label: lang === 'ar' ? 'المركز الثاني — الروبوتات' : '2nd Place Robotics',
      sub: lang === 'ar' ? '~30 فريقاً · بنها' : '~30 teams · Banha',
    },
    {
      icon: Terminal,
      label: lang === 'ar' ? 'دعم فني IT (9 أشهر)' : 'IT Support (9 mos)',
      sub: lang === 'ar' ? 'جامعة الجلالة' : 'Galala University',
    },
    {
      icon: GraduationCap,
      label: lang === 'ar' ? 'علوم الذكاء الاصطناعي' : 'AI Science (Level 3)',
      sub: lang === 'ar' ? 'منحة DataCamp 2026' : 'DataCamp Scholar 2026',
    },
  ];

  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 px-4 sm:px-8 overflow-visible"
    >
      {/* Floating hand-inked micro-illustrations over the clouds — logical start/end prevents RTL overlap with falling character */}
      <motion.div
        initial={{ opacity: 0, rotate: -14, y: 20 }}
        whileInView={{ opacity: 1, rotate: -10, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="hidden xl:block absolute start-[6%] top-[20%] w-24 h-24 animate-float-gentle pointer-events-none select-none opacity-85"
      >
        <MicrochipSketchSvg className="w-full h-full drop-shadow-md" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, rotate: 12, y: 24 }}
        whileInView={{ opacity: 1, rotate: 8, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.12 }}
        className="hidden xl:block absolute start-[10%] bottom-[12%] w-28 h-24 animate-float-gentle pointer-events-none select-none opacity-85"
        style={{ animationDelay: '1.8s' }}
      >
        <RetroWindowSketchSvg className="w-full h-full drop-shadow-md" />
      </motion.div>

      {/* Centered Editorial Copy */}
      <div className="max-w-2xl xl:max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E6875] mb-5">
            <Cpu className="w-3.5 h-3.5 text-[#111318]" />
            <span>{lang === 'ar' ? 'نبذة عنّي' : 'ABOUT ME'}</span>
          </span>

          <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.05] text-[#111318]">
            {lang === 'ar' ? (
              <>
                حياة كاملة خلف <span className="text-[#6E7785]">لوحة المفاتيح.</span>
              </>
            ) : (
              <>
                A life behind{' '}
                <span className="text-[#6E7785]">the keyboard.</span>
              </>
            )}
          </h2>

          <p className="mt-7 text-base sm:text-xl leading-relaxed text-[#353D4A] font-normal max-w-2xl mx-auto">
            {lang === 'ar'
              ? 'أنا زياد عصمت شحاتة، طالب علوم ذكاء اصطناعي بجامعة الجلالة، مطور Full-Stack وأنظمة (Python و C++23 و TypeScript و .NET)، ومؤسس NOVAIR. ببني منتجات حقيقية تحل مشاكل عملية — من منصات طلبات حية وإضافات لينكس إلى الرؤية الحاسوبية والروبوتات.'
              : "I'm Zeyad, an AI & Computer Science student at Galala University working across full-stack platforms, C++23 Linux systems, and applied AI. I build real products that solve real problems — and I'm building NOVAIR to ship bilingual software at global quality."}
          </p>

          {/* Compact Verified Highlights Strip */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-start">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="cloud-card rounded-2xl p-3.5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#111318] text-[#FACC15] flex items-center justify-center mb-2.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="font-display font-bold text-xs sm:text-[13px] text-[#111318] leading-snug">
                    {item.label}
                  </div>
                  <div className="font-mono text-[10px] text-[#5E6875] mt-0.5 truncate">
                    {item.sub}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Expandable Full Engineering Story */}
          <div className="mt-8">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#475569] hover:text-[#111318] transition-colors"
            >
              <span>
                {expanded
                  ? lang === 'ar'
                    ? 'إخفاء التفاصيل'
                    : 'Hide full story'
                  : lang === 'ar'
                    ? 'اقرأ القصة الهندسية الكاملة'
                    : 'Read full engineering story'}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 cloud-card rounded-2xl p-6 text-start space-y-3.5 text-sm sm:text-[15px] text-[#334155] leading-relaxed">
                    {PERSONAL.about.paragraphs.map((p, idx) => (
                      <p key={idx}>{t(p)}</p>
                    ))}
                    <div className="pt-2 flex flex-wrap gap-2">
                      {PERSONAL.languages.map((l) => (
                        <span
                          key={l.code}
                          className="px-3 py-1 rounded-full bg-[#111318]/[0.06] text-xs font-mono text-[#111318]"
                        >
                          {t(l.name)} · {t(l.level)}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em] text-[#7D8898]">
            {lang === 'ar' ? 'كمّل نزول عشان تشوف المشاريع ↓' : 'Keep falling to see selected work ↓'}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
