import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, FileText, Github, Linkedin, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { useLanguage } from '../i18n/LanguageContext';
import { NeuralCanvas } from '../components/NeuralCanvas';
import { NovairMonogram } from '../components/Monograms';
import { SpotlightCard } from '../components/SpotlightCard';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden eng-grid-bg"
    >
      {/* Subtle radial atmospheric glow */}
      <div
        className="pointer-events-none absolute -top-32 start-1/4 w-[34rem] h-[34rem] rounded-full bg-cyan-ice/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 end-0 w-[28rem] h-[28rem] rounded-full bg-gold-eng/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-300"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t(PERSONAL.fullName)}</span>
              <span className="text-slate-600">•</span>
              <span className="text-cyan-ice">{lang === 'ar' ? 'جامعة الجلالة — AIAS' : 'Galala University • AIAS'}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.55rem] font-bold tracking-tight text-white leading-[1.1]"
            >
              {t(PERSONAL.heroHeadline)}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="text-base sm:text-lg text-slate-300/90 max-w-2xl leading-relaxed"
            >
              {t(PERSONAL.heroSubheadline)}
            </motion.p>

            {/* Positioning Chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              className="flex flex-wrap gap-2"
            >
              {PERSONAL.positioningTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-medium text-slate-200"
                >
                  {t(tag)}
                </span>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-cyan-ice hover:bg-sky-300 text-obsidian font-semibold text-sm transition-all shadow-[0_0_28px_rgba(56,189,248,0.28)]"
              >
                <span>{lang === 'ar' ? 'استعرض أعمالي' : 'View My Work'}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#novair"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-novair-lime/15 hover:bg-novair-lime hover:text-obsidian text-novair-lime border border-novair-lime/40 font-semibold text-sm transition-all"
              >
                <NovairMonogram variant="lime" className="w-4 h-4" />
                <span>{lang === 'ar' ? 'استكشف NOVAIR' : 'Explore NOVAIR'}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-colors"
              >
                <span>{lang === 'ar' ? 'تواصل معي' : "Let's Connect"}</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl bg-white/[0.03] hover:bg-white/10 border border-white/15 text-slate-200 hover:text-white font-mono text-xs sm:text-sm transition-colors"
              >
                <FileText className="w-4 h-4 text-cyan-ice" />
                <span>{lang === 'ar' ? 'السيرة الذاتية' : 'View CV'}</span>
              </button>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="flex items-center gap-4 pt-2"
            >
              <a
                href={PERSONAL.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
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
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-cyan-ice" />
                <span className="font-mono">LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
              </a>
            </motion.div>
          </div>

          {/* Interactive Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative"
          >
            <SpotlightCard className="relative aspect-square max-w-[440px] mx-auto rounded-3xl glass-panel p-4 sm:p-6">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-ice" />
                  <span>ENG.ZEYAD // SYSTEM.CORE</span>
                </span>
                <span className="text-gold-eng">CLASS OF 2027</span>
              </div>

              <div className="w-full h-[76%]">
                <NeuralCanvas />
              </div>

              {/* Verified Snapshot Bar */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                <div className="rounded-xl bg-white/[0.03] py-2 px-1">
                  <div className="font-display font-bold text-base sm:text-lg text-white">2nd</div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                    {lang === 'ar' ? 'بطولة الروبوتات' : 'Robotics Award'}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] py-2 px-1">
                  <div className="font-display font-bold text-base sm:text-lg text-cyan-ice">9 Mo</div>
                  <div className="text-[10px] sm:text-[11px] text-slate-400 truncate">
                    {lang === 'ar' ? 'خبرة IT عملية' : 'University IT'}
                  </div>
                </div>
                <div className="rounded-xl bg-white/[0.03] py-2 px-1">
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
    </section>
  );
};
