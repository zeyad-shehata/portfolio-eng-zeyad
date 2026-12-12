import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * 120fps GPU-Accelerated Scroll-Choreographed Airborne Character Engine.
 * - At scrollY = 0, the seated developer is pixel-locked inside `[data-hero-chair]` in HeroSection.
 * - On desktop (>= 1024px): launches cleanly from the chair into the wide sky margin,
 *   glides past About/Projects/NOVAIR, flips upside-down past Experience, and dives onto the red pad.
 * - On mobile / narrow viewports (< 1024px): launches off the chair into a dramatic drop into the clouds
 *   and fades cleanly away before text sections so mobile readability stays 100% unobstructed,
 *   then lands full-sized on the crimson pad in ContactSection!
 */
export const SkyfallCharacter: React.FC = () => {
  const { isRtl } = useLanguage();
  const { scrollY, scrollYProgress } = useScroll();

  const smoothP = useSpring(scrollYProgress, {
    stiffness: 76,
    damping: 22,
    mass: 0.72,
  });

  const rawVelocity = useVelocity(scrollY);
  const smoothVel = useSpring(rawVelocity, { stiffness: 95, damping: 24 });

  const [layout, setLayout] = useState({
    vw: typeof window !== 'undefined' ? window.innerWidth : 1440,
    vh: typeof window !== 'undefined' ? window.innerHeight : 900,
    chairX: typeof window !== 'undefined' ? window.innerWidth / 2 : 720,
    chairY: typeof window !== 'undefined' ? window.innerHeight * 0.5 : 450,
    ready: false,
  });

  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const chairEl = document.querySelector('[data-hero-chair]') as HTMLElement | null;
      let chairX = vw / 2;
      let chairY = vh * 0.5;
      if (chairEl) {
        const rect = chairEl.getBoundingClientRect();
        const docTop = rect.top + window.scrollY;
        chairX = rect.left + rect.width / 2;
        chairY = docTop + rect.height * 0.47;
      }
      setLayout({ vw, vh, chairX, chairY, ready: true });
    };

    measure();
    const t = window.setTimeout(measure, 160);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const isCompactViewport = layout.vw < 1024;
  const dirSign = isRtl ? -1 : 1;

  // Wide desktop sky margin clears all cards (including Awards & Certs) with zero overlap
  const marginX = isCompactViewport
    ? 0
    : Math.min(layout.vw * 0.44, 635) * dirSign;

  const startOffsetX = layout.chairX - layout.vw / 2;
  const startY = layout.chairY;
  const midY = layout.vh * 0.46;
  const landOffsetX = isCompactViewport ? 0 : Math.min(layout.vw * 0.23, 320) * dirSign;

  const x = useTransform(
    smoothP,
    [0, 0.015, 0.09, 0.28, 0.46, 0.62, 0.74, 0.85, 0.94, 1],
    [
      startOffsetX,
      startOffsetX,
      marginX * 0.98,
      marginX * 1.02,
      marginX * 0.97,
      marginX * 0.96,
      marginX * 1.0,
      marginX * 0.94,
      landOffsetX,
      landOffsetX,
    ]
  );

  const y = useTransform(
    smoothP,
    [0, 0.015, 0.09, 0.3, 0.55, 0.75, 0.87, 0.94, 1],
    isCompactViewport
      ? [
          startY,
          startY + 12,
          layout.vh * 0.95,
          layout.vh * 0.95,
          layout.vh * 0.95,
          layout.vh * 0.95,
          layout.vh * 0.95,
          layout.vh * 0.95,
          layout.vh * 0.95,
        ]
      : [
          startY,
          startY + 10,
          midY + 14,
          midY - 12,
          midY + 14,
          midY - 10,
          midY + 26,
          layout.vh * 0.64,
          layout.vh * 0.68,
        ]
  );

  const flightScale = isCompactViewport ? 0.68 : 0.9;
  const launchScale = isCompactViewport ? 0.72 : 0.96;

  const scale = useTransform(
    smoothP,
    [0, 0.02, 0.11, 0.58, 0.72, 0.84, 0.93],
    [
      launchScale,
      launchScale,
      flightScale,
      flightScale,
      flightScale * 0.93,
      flightScale * 0.95,
      flightScale * 1.04,
    ]
  );

  const choreoRotate = useTransform(
    smoothP,
    [0, 0.02, 0.11, 0.35, 0.57, 0.62, 0.76, 0.84, 0.93],
    [0, 0, 5 * dirSign, -4 * dirSign, 8 * dirSign, -12 * dirSign, 10 * dirSign, 4 * dirSign, 0]
  );
  const velBank = useTransform(smoothVel, [-2400, 0, 2400], [-10 * dirSign, 0, 10 * dirSign]);
  const rotate = useTransform([choreoRotate, velBank], ([a, b]) => (a as number) + (b as number));

  // Appear smoothly as Hero's pixel-locked seated sprite detaches on first scroll
  const enterOpacity = useTransform(scrollY, [0, 14, 42], [0, 0, 1]);
  // On mobile/tablet (<1024px), cleanly fade out after dropping off the chair into the clouds
  // so zero text in About/Experience is ever covered; on desktop, stay visible until landing pad!
  const exitOpacity = useTransform(
    smoothP,
    isCompactViewport ? [0, 0.045, 0.085, 1] : [0, 0.895, 0.935, 1],
    isCompactViewport ? [1, 1, 0, 0] : [1, 1, 0, 0]
  );
  const masterOpacity = useTransform([enterOpacity, exitOpacity], ([a, b]) => (a as number) * (b as number));

  // Snappy anime-frame pose swap between Free-Fall and Upside-Down Flip (zero ghosting)
  const freefallOpacity = useTransform(
    smoothP,
    [0, 0.585, 0.598, 0.815, 0.828, 1],
    [1, 1, 0, 0, 1, 1]
  );
  const tumbleOpacity = useTransform(smoothP, [0.585, 0.598, 0.815, 0.828], [0, 1, 1, 0]);
  const tumbleScaleMod = useTransform(smoothP, [0.585, 0.615, 0.828], [0.92, 1, 0.94]);

  if (!layout.ready) return null;

  return (
    <div
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Outer static center anchor — inner motion.div handles GPU x/y/scale/rotate cleanly */}
      <motion.div
        style={{
          position: 'fixed',
          left: '50%',
          top: 0,
          x,
          y,
          scale,
          rotate,
          opacity: masterOpacity,
          marginLeft: -125,
          marginTop: -160,
          willChange: 'transform, opacity',
        }}
        className="w-[250px] h-[320px]"
      >
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full h-full"
        >
          {/* Airborne Pose 1: Free-Fall Drift */}
          <motion.img
            src="/assets/character/freefall.png"
            alt=""
            decoding="sync"
            style={{
              opacity: freefallOpacity,
              transform: isRtl ? 'scaleX(-1)' : undefined,
            }}
            className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_24px_34px_rgba(17,19,24,0.2)] select-none will-change-transform"
          />

          {/* Airborne Pose 2: Upside-Down Mid-Air Flip */}
          <motion.img
            src="/assets/character/tumble.png"
            alt=""
            decoding="sync"
            style={{
              opacity: tumbleOpacity,
              scale: tumbleScaleMod,
              transform: isRtl ? 'scaleX(-1)' : undefined,
            }}
            className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_24px_34px_rgba(17,19,24,0.22)] select-none will-change-transform"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};
