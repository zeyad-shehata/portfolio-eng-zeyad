import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { useLanguage } from '../i18n/LanguageContext';
import { NovairMonogram } from '../components/Monograms';
import { Magnetic } from '../components/Magnetic';
import { SpotlightCard } from '../components/SpotlightCard';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden"
    >
      {/* Subtle atmospheric vignettes that let the Three.js 3D core shine */}
      <div
        className="pointer-events-none absolute -top-32 start-1/4 w-[36rem] h-[36rem] rounded-full bg-cyan-ice/[0.08] blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 end-0 w-[30rem] h-[30rem] rounded-full bg-gold-eng/[0.08] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-obsidian/70 backdrop-blur-md border border-white/15 text-xs font-mono text-slate-200"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t(PERSONAL.fullName)}</span>
              <span className="text-slate-600">•</span>
              <span className="text-cyan-ice">{lang === 'ar' ? 'جامعة الجلالة — AIAS' : 'Galala University • AIAS'}</span>
            </motion.div>

            {/* Masked Kinetic Display Headline */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 42 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight text-white leading-[1.08] drop-shadow-[0_6px_30px_rgba(0,0,0,0.7)]"
              >
                {t(PERSONAL.heroHeadline)}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="text-base sm:text-lg text-slate-300/95 max-w-2xl leading-relaxed"
            >
              {t(PERSONAL.heroSubheadline)}
            </motion.p>

            {/* Positioning Chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap gap-2"
            >
              {PERSONAL.positioningTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-obsidian/65 backdrop-blur-md border border-white/12 text-xs font-medium text-slate-200"
                >
                  {t(tag)}
                </span>
              ))}
            </motion.div>

            {/* Magnetic Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-cyan-ice hover:bg-sky-300 text-obsidian font-semibold text-sm transition-all shadow-[0_0_32px_rgba(56,189,248,0.34)]"
                >
                  <span>{lang === 'ar' ? 'استعرض أعمالي' : 'View My Work'}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#novair"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-novair-lime/15 hover:bg-novair-lime hover:text-obsidian text-novair-lime border border-novair-lime/45 font-semibold text-sm backdrop-blur-md transition-all"
                >
                  <NovairMonogram variant="lime" className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'استكشف NOVAIR' : 'Explore NOVAIR'}</span>
                </a>
              </Magnetic>

              <Magnetic>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-obsidian/65 hover:bg-white/10 border border-white/15 text-white font-medium text-sm backdrop-blur-md transition-colors"
                >
                  <span>{lang === 'ar' ? 'تواصل معي' : "Let's Connect"}</span>
                </a>
              </Magnetic>

              <Magnetic>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl bg-obsidian/65 hover:bg-white/10 border border-white/15 text-slate-200 hover:text-white font-mono text-xs sm:text-sm backdrop-blur-md transition-colors"
                >
                  <FileText className="w-4 h-4 text-cyan-ice" />
                  <span>{lang === 'ar' ? 'السيرة الذاتية' : 'View CV'}</span>
                </button>
              </Magnetic>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <a
                href={PERSONAL.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-cyan-ice" />
                <span className="font-mono">github.com/zeyad-shehata</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
              <span className="text-slate-700">|</span>
              <a
                href={PERSONAL.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cyan-ice" />
                <span className="font-mono">LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </motion.div>
          </div>

          {/* Open 3D Stage & Floating HUD Telemetry Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col justify-between min-h-[300px] sm:min-h-[380px] lg:min-h-[460px]"
          >
            {/* Top floating HUD pill */}
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-obsidian/55 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-300">
              <span className="inline-flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-cyan-ice" />
                <span>ENG.ZEYAD // 3D.CORE</span>
              </span>
              <span className="text-gold-eng">CLASS OF 2027</span>
            </div>

            {/* Open transparent window where the Three.js 3D core floats live */}
            <div className="flex-1 flex items-center justify-center py-10 lg:py-20 pointer-events-none">
              <span className="sr-only">Interactive 3D Three.js Engineering Core</span>
            </div>

            {/* Bottom floating 3D Tilt Verified Snapshot Bar */}
            <SpotlightCard className="rounded-2xl bg-obsidian/65 backdrop-blur-xl border border-white/12 p-3.5">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-white/[0.04] py-2.5 px-1.5 border border-white/5">
                  <div className="font-display font-bold text-base sm:text-lg text-white">2nd</div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                    {lang === 'ar' ? 'بطولة الروبوتات' : 'Robotics Award'}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.04] py-2.5 px-1.5 border border-white/5">
                  <div className="font-display font-bold text-base sm:text-lg text-cyan-ice">9 Mo</div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                    {lang === 'ar' ? 'خبرة IT عملية' : 'University IT'}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.04] py-2.5 px-1.5 border border-white/5">
                  <div className="font-display font-bold text-base sm:text-lg text-novair-lime inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>NOVAIR</span>
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                    {lang === 'ar' ? 'المؤسس' : 'Founder'}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll-Down Storytelling Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        className="relative z-10 mx-auto mt-8 hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-obsidian/60 backdrop-blur-md border border-white/10 text-[11px] font-mono text-slate-400 hover:text-cyan-ice hover:border-cyan-ice/40 transition-colors"
      >
        <span>{lang === 'ar' ? 'مرّر لاستكشاف القصة ثلاثية الأبعاد' : 'SCROLL TO EXPLORE 3D STORY'}</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </motion.a>
    </section>
  );
};
