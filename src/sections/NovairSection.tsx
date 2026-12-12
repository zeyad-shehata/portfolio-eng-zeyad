import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers, Shield, Sparkles } from 'lucide-react';
import { NOVAIR } from '../data/novair';
import { useLanguage } from '../i18n/LanguageContext';
import { NovairMonogram } from '../components/Monograms';
import { Magnetic } from '../components/Magnetic';

export const NovairSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeShot, setActiveShot] = useState(0);
  const currentShot = NOVAIR.screenshots[activeShot];

  return (
    <section
      id="novair"
      className="relative py-24 sm:py-32 bg-novair-bg/85 backdrop-blur-[2px] border-y border-white/10 overflow-hidden"
    >
      {/* Distinct NOVAIR atmospheric lighting */}
      <div
        className="pointer-events-none absolute -top-24 end-1/4 w-[32rem] h-[32rem] rounded-full bg-novair-lime/[0.07] blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 start-0 w-[26rem] h-[26rem] rounded-full bg-novair-rose/[0.09] blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Brand Identity Bar */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/10"
        >
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-3">
              <NovairMonogram variant="badge" className="w-11 h-11 shadow-lg" />
              <div className="flex items-center gap-2.5">
                <NovairMonogram variant="lime" className="w-5 h-5" />
                <span className="font-display font-bold text-xl sm:text-2xl tracking-[0.14em] text-novair-ink">
                  NOVAIR
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-novair-lime/15 border border-novair-lime/35 font-mono text-[11px] text-novair-lime uppercase">
                {t(NOVAIR.founderRole)}
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-novair-ink leading-[1.08] tracking-tight">
              {t(NOVAIR.headline)}
            </h2>

            <p className="text-sm sm:text-base lg:text-lg text-slate-300/90 leading-relaxed max-w-2xl">
              {t(NOVAIR.subheadline)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={NOVAIR.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-novair-lime text-obsidian font-semibold text-sm hover:brightness-110 transition-all shadow-[0_0_30px_rgba(200,241,53,0.28)]"
              >
                <span>{lang === 'ar' ? 'زيارة موقع NOVAIR المباشر' : 'Visit Live NOVAIR Website'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Magnetic>
          </div>
        </motion.div>

        {/* Interactive Authentic Screenshot Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="mt-12 grid lg:grid-cols-12 gap-8 items-start"
        >
          {/* Browser Frame */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="NOVAIR Screenshots">
                {NOVAIR.screenshots.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={activeShot === idx}
                    onClick={() => setActiveShot(idx)}
                    className={`min-h-[38px] px-3.5 rounded-full text-xs font-medium transition-all border ${
                      activeShot === idx
                        ? 'bg-novair-lime text-obsidian border-novair-lime font-semibold'
                        : 'bg-white/[0.04] text-slate-300 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {t(shot.label)}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-slate-400">novair-agency.com</span>
            </div>

            <div className="rounded-2xl novair-panel overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className="flex items-center gap-2 px-4 py-2.5 bg-[#13151B] border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="ms-2 font-mono text-[11px] text-slate-400 truncate">
                  https://novair-agency.com
                </span>
              </div>
              <div className="relative aspect-[16/10] bg-[#0A0B0E]">
                <img
                  src={currentShot.src}
                  alt={t(currentShot.alt)}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Story, Vision & Evolution */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl novair-panel p-5 sm:p-6 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-novair-lime uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'ar' ? 'قصة العلامة والتطور' : 'Brand Story & Evolution'}</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{t(NOVAIR.brandStory)}</p>
              <p className="text-xs text-slate-400 pt-2 border-t border-white/10 leading-relaxed">
                {t(NOVAIR.evolutionNote)}
              </p>
            </div>

            <div className="rounded-2xl novair-panel p-5 sm:p-6 space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-novair-rose uppercase tracking-wider">
                <Shield className="w-4 h-4" />
                <span>{lang === 'ar' ? 'الرؤية الهندسية' : 'Company Vision'}</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{t(NOVAIR.vision)}</p>
            </div>

            <div className="rounded-2xl novair-panel p-5 space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {lang === 'ar' ? 'القنوات الرسمية الموثّقة' : 'Verified NOVAIR Channels'}
              </h3>
              <div className="flex flex-wrap gap-2">
                {NOVAIR.socials.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-novair-lime hover:text-obsidian border border-white/10 text-xs text-slate-200 transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Verified Capabilities */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NOVAIR.verifiedCapabilities.map((cap, idx) => (
            <div key={idx} className="rounded-2xl novair-panel p-5 space-y-2.5">
              <span className="font-mono text-xs text-novair-lime">0{idx + 1}</span>
              <h3 className="font-display font-semibold text-white text-base">{t(cap.title)}</h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{t(cap.desc)}</p>
            </div>
          ))}
        </div>

        {/* 5-Stage Delivery & Architecture */}
        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl novair-panel p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-novair-lime mb-4">
              {lang === 'ar' ? 'مراحل التسليم الهندسي في NOVAIR' : 'NOVAIR 5-Stage Delivery Workflow'}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {NOVAIR.deliveryStages.map((stage) => (
                <div
                  key={stage.num}
                  className="rounded-xl bg-white/[0.03] border border-white/10 p-3 flex flex-col justify-between"
                >
                  <span className="font-mono text-[11px] text-novair-lime">{stage.num}</span>
                  <div className="font-display font-semibold text-sm text-white mt-2">
                    {t(stage.title)}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">{t(stage.duration)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl novair-panel p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-novair-ink mb-4">
              <Layers className="w-4 h-4 text-novair-lime" />
              <span>{lang === 'ar' ? 'المعمارية البرمجية الموثّقة' : 'Audited Technical Architecture'}</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {NOVAIR.architectureHighlights.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 font-mono text-[11px] text-slate-200"
                >
                  <CheckCircle2 className="w-3 h-3 text-novair-lime shrink-0" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-400 leading-relaxed max-w-4xl">
          {t(NOVAIR.engineeringNote)}
        </p>
      </div>
    </section>
  );
};
