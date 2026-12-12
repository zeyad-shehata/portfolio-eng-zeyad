import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { NOVAIR } from '../data/novair';
import { useLanguage } from '../i18n/LanguageContext';

export const NovairSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeShot, setActiveShot] = useState(0);

  const currentShot = NOVAIR.screenshots[activeShot] ?? NOVAIR.screenshots[0];

  return (
    <section id="novair" className="relative py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto md:pe-20 lg:pe-28">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="cloud-card rounded-[28px] p-6 sm:p-10 lg:p-12 overflow-hidden"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111318] text-white font-mono text-[11px] tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{lang === 'ar' ? 'شركتي التقنية · المؤسس' : 'FOUNDED VENTURE · NOVAIR'}</span>
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] text-[#111318] leading-[1.06]">
                {lang === 'ar' ? (
                  <>
                    أبني <span className="text-[#6E7785]">NOVAIR.</span>
                  </>
                ) : (
                  <>
                    Building <span className="text-[#6E7785]">NOVAIR.</span>
                  </>
                )}
              </h2>

              <p className="text-sm sm:text-base text-[#3C4655] leading-relaxed">
                {t(NOVAIR.subheadline)}
              </p>

              {/* Architecture Pill Grid */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {NOVAIR.architectureHighlights.slice(0, 7).map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-full bg-white/90 border border-slate-200/80 text-[11px] font-mono text-[#1E293B]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={NOVAIR.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#111318] text-white hover:bg-[#272E3B] text-sm font-semibold shadow-pill transition-all hover:-translate-y-0.5"
                >
                  <span>{lang === 'ar' ? 'زيارة novair-agency.com' : 'Visit novair-agency.com'}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FACC15]" />
                </a>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5E6875]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? '21 مساراً EN/AR' : '21 Prerendered EN/AR Routes'}</span>
                </span>
              </div>
            </div>

            {/* Right Interactive Polaroid Screenshot Frame */}
            <div className="lg:col-span-6">
              <motion.div
                whileHover={{ rotate: 0, y: -4 }}
                className="bg-white rounded-2xl p-3 pb-4 shadow-polaroid border border-white transition-transform duration-300 lg:rotate-[1.5deg]"
              >
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0A0B0E]">
                  <img
                    src={currentShot.src}
                    alt={t(currentShot.alt)}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Screenshot switcher pills inside the Polaroid bottom strip */}
                <div className="pt-3.5 px-1 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {NOVAIR.screenshots.map((shot, idx) => (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setActiveShot(idx)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors ${
                          idx === activeShot
                            ? 'bg-[#111318] text-white'
                            : 'bg-slate-100 text-[#475569] hover:bg-slate-200'
                        }`}
                      >
                        {t(shot.label)}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#64748B]">
                    LIVE STUDIO
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
