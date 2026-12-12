import React from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppIcon } from '../components/CharacterArt';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const { lang } = useLanguage();
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 90, damping: 24 });

  // Empty rolling chair stays behind, recoils subtly, and drifts upward as user scrolls!
  const chairTilt = useTransform(smoothScrollY, [12, 320], [0, -14]);
  const chairDriftY = useTransform(smoothScrollY, [12, 360], [0, -48]);
  // Pixel-locked seated character detaches cleanly as SkyfallCharacter launches into free-fall!
  const seatedOpacity = useTransform(scrollY, [0, 14, 42], [1, 1, 0]);
  const seatedLiftY = useTransform(scrollY, [0, 42], [0, 14]);
  const promptOpacity = useTransform(smoothScrollY, [0, 110], [1, 0]);
  const wordmarkScale = useTransform(smoothScrollY, [0, 460], [1, 0.93]);
  const wordmarkOpacity = useTransform(smoothScrollY, [0, 460], [1, 0.25]);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-between overflow-hidden px-4 sm:px-8 pt-20 sm:pt-24 pb-6 sm:pb-10"
    >
      {/* Playful opening caption matching the viral reel hook */}
      <motion.div
        style={{ opacity: promptOpacity }}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="w-full flex justify-center pointer-events-none z-20 mt-1 sm:mt-2"
      >
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white/90 font-mono text-[11px] sm:text-xs text-[#2B3442] shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15] ring-2 ring-[#111318]/20" />
          {lang === 'ar' ? 'استنى بس لما أسيب الكرسي ☁️' : 'Wait till I leave the chair ☁️'}
        </span>
      </motion.div>

      {/* Center Stage: Giant ZEYAD Wordmark + Pixel-Locked Seated Character on Rolling Office Chair */}
      <div className="relative w-full max-w-[1380px] flex items-center justify-center select-none my-auto py-16 sm:py-20">
        <motion.h1
          style={{ scale: wordmarkScale, opacity: wordmarkOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-extrabold uppercase text-[#111318] tracking-[-0.06em] leading-[0.86] text-center whitespace-nowrap will-change-transform"
          aria-label="Zeyad Esmat Shehata"
        >
          <span
            className="block"
            style={{
              fontSize:
                lang === 'ar'
                  ? 'clamp(5.2rem, 23vw, 17.5rem)'
                  : 'clamp(4.4rem, 21.5vw, 18.5rem)',
            }}
          >
            {lang === 'ar' ? 'زياد' : 'ZEYAD'}
          </span>
        </motion.h1>

        {/*
          CRITICAL: Use flexbox centering on the outer static overlay so Framer Motion's
          `style={{ rotate, y }}` NEVER conflicts with CSS translate(-50%, -50%)!
        */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 pt-8 sm:pt-12">
          <motion.div
            data-hero-chair
            style={{ rotate: chairTilt, y: chairDriftY }}
            className="relative w-[155px] h-[274px] sm:w-[204px] sm:h-[360px] will-change-transform"
          >
            {/* Layer 1: High-contrast manga-ink rolling office chair */}
            <img
              src="/assets/character/chair.png"
              alt=""
              decoding="sync"
              className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_24px_28px_rgba(17,19,24,0.18)]"
            />

            {/* Layer 2: Seated developer pixel-locked inside chair via flex wrapper (zero transform override!) */}
            <div className="absolute inset-0 flex items-center justify-center pb-[6%] pl-[2.5%]">
              <motion.img
                src="/assets/character/seated.png"
                alt="Illustrated developer seated in office chair"
                decoding="sync"
                style={{
                  opacity: seatedOpacity,
                  y: seatedLiftY,
                }}
                className="h-[87%] w-auto max-w-none object-contain drop-shadow-[0_10px_18px_rgba(17,19,24,0.16)] will-change-transform"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Corner Editorial Metadata + Quick Actions */}
      <div className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center sm:items-end justify-between gap-3.5 sm:gap-4 z-20 pt-2">
        <div className="text-center sm:text-start">
          <p className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#111318]">
            {lang === 'ar' ? 'مهندس ذكاء اصطناعي وبرمجيات' : 'AI & SOFTWARE DEVELOPER'}
          </p>
          <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#5E6875] mt-0.5">
            {lang === 'ar'
              ? 'مؤسس NOVAIR · جامعة الجلالة · مصر'
              : 'FOUNDER OF NOVAIR · GALALA UNIVERSITY · EGYPT'}
          </p>
        </div>

        <motion.a
          href="#about"
          style={{ opacity: promptOpacity }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white border border-white/90 text-xs font-medium text-[#111318] shadow-pill transition-all hover:-translate-y-0.5"
        >
          <span>{lang === 'ar' ? 'انزل عشان تشوف السقوط الحر' : 'Scroll to trigger gravity'}</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </motion.a>

        <div className="flex items-center gap-2">
          <a
            href={PERSONAL.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-full bg-[#111318] text-white hover:bg-[#25D366] hover:text-[#0A1526] text-xs font-semibold shadow-pill transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-full bg-white/80 hover:bg-white border border-white/90 text-[#111318] text-xs font-semibold shadow-pill transition-colors"
          >
            <span>{lang === 'ar' ? 'السيرة الذاتية' : 'View CV'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
