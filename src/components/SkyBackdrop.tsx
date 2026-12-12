import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';

export const SkyBackdrop: React.FC = () => {
  const { lang } = useLanguage();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.8,
  });

  // GPU-only mouse parallax (zero React re-renders on mousemove!)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 50, damping: 20 });

  const bgShiftX = useTransform(mouseX, [-1, 1], [14, -14]);
  const bgShiftY = useTransform(mouseY, [-1, 1], [10, -10]);
  const midShiftX = useTransform(mouseX, [-1, 1], [26, -26]);

  // Parallax vertical drift through the daytime cloud layers
  const skyPhotoY = useTransform(smoothProgress, [0, 1], ['0%', '-12%']);
  const skyPhotoScale = useTransform(smoothProgress, [0, 0.85], [1.06, 1.18]);
  const cloudDriftY = useTransform(smoothProgress, [0, 1], ['0%', '-42%']);
  const duskTintOpacity = useTransform(smoothProgress, [0.58, 0.84, 0.96], [0, 0.45, 0.85]);

  const [hud, setHud] = useState({
    altitude: 12000,
    phase: 'chair' as 'chair' | 'freefall' | 'drift' | 'tumble' | 'landed',
  });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      rawMouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawMouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [rawMouseX, rawMouseY]);

  useEffect(() => {
    let lastRounded = 12000;
    let lastPhase: typeof hud.phase = 'chair';
    return smoothProgress.on('change', (v) => {
      const clamped = Math.max(0, Math.min(1, v));
      // Throttle HUD text updates to 100ft increments to keep main thread spotless
      const ft = Math.round(((1 - Math.min(clamped / 0.91, 1)) * 12000) / 100) * 100;
      const phase: typeof hud.phase =
        clamped < 0.035
          ? 'chair'
          : clamped < 0.34
            ? 'freefall'
            : clamped < 0.58
              ? 'drift'
              : clamped < 0.86
                ? 'tumble'
                : 'landed';
      if (ft !== lastRounded || phase !== lastPhase) {
        lastRounded = ft;
        lastPhase = phase;
        setHud({ altitude: ft, phase });
      }
    });
  }, [smoothProgress]);

  const phaseLabel = {
    chair: lang === 'ar' ? 'على الكرسي' : 'CHAIR QA',
    freefall: lang === 'ar' ? 'سقوط حر' : 'FREE-FALL',
    drift: lang === 'ar' ? 'بين السحاب' : 'CLOUD DRIFT',
    tumble: lang === 'ar' ? 'انقلاب هوائي' : 'AERIAL FLIP',
    landed: lang === 'ar' ? 'هبوط آمن' : 'TOUCHDOWN',
  }[hud.phase];

  const isDarkHud = hud.phase === 'landed';

  return (
    <>
      <div
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#D5E9FC]"
        aria-hidden="true"
      >
        {/* High-Resolution Editorial Daytime Sky & Cumulus Photograph */}
        <motion.div
          style={{
            x: bgShiftX,
            y: skyPhotoY,
            scale: skyPhotoScale,
          }}
          className="absolute -inset-8 will-change-transform"
        >
          <img
            src="/assets/sky/sky-day.jpg"
            alt=""
            className="w-full h-[120vh] object-cover object-center opacity-95 select-none"
          />
          {/* Subtle bright sky haze veil so black editorial typography stays razor sharp */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(210,234,254,0.34) 0%, rgba(235,245,255,0.46) 45%, rgba(242,248,255,0.58) 100%)',
            }}
          />
        </motion.div>

        {/* Secondary parallax soft volumetric cloud mist layers drifting upward as you fall */}
        <motion.div
          style={{
            x: midShiftX,
            y: cloudDriftY,
          }}
          className="absolute inset-0 will-change-transform"
        >
          <div
            className="absolute -left-24 top-[24%] w-[640px] h-[280px] rounded-full blur-3xl opacity-70 animate-cloud-slow"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.4) 55%, rgba(255,255,255,0) 78%)',
            }}
          />
          <div
            className="absolute -right-24 top-[54%] w-[680px] h-[300px] rounded-full blur-3xl opacity-75 animate-cloud-reverse"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(240,248,255,0.45) 55%, rgba(255,255,255,0) 78%)',
            }}
          />
          <div
            className="absolute left-[18%] top-[92%] w-[720px] h-[300px] rounded-full blur-3xl opacity-65 animate-cloud-slow"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,255,255,0.9) 0%, rgba(230,242,254,0.35) 55%, rgba(255,255,255,0) 78%)',
            }}
          />
        </motion.div>

        {/* Smooth atmospheric twilight gradient as you descend toward the night-sky finale */}
        <motion.div
          style={{ opacity: duskTintOpacity, y: bgShiftY }}
          className="absolute inset-0 bg-gradient-to-b from-[#9EC0E5]/30 via-[#44638A]/55 to-[#122238]/90 will-change-transform"
        />
      </div>

      {/* Minimal Top-Start Altitude HUD (Wide Desktop Only) */}
      <div
        className={`hidden xl:flex fixed top-5 start-5 z-40 items-center gap-2.5 px-3.5 py-2 rounded-full text-[11px] font-mono tracking-wider transition-all duration-300 select-none ${
          isDarkHud
            ? 'bg-[#162943]/80 text-slate-200 border border-white/15 backdrop-blur-md'
            : 'bg-white/75 text-[#111318] border border-white/90 shadow-pill backdrop-blur-md'
        }`}
        aria-label="Scroll altitude indicator"
      >
        <span
          className={`w-2 h-2 rounded-full ${
            hud.phase === 'landed'
              ? 'bg-[#DC2626]'
              : hud.phase === 'chair'
                ? 'bg-emerald-500'
                : 'bg-[#FACC15] animate-pulse'
          }`}
        />
        <span className="font-semibold">{phaseLabel}</span>
        <span className="opacity-40">·</span>
        <span dir="ltr" className="tabular-nums opacity-80">
          ALT {hud.altitude.toLocaleString()} FT
        </span>
      </div>
    </>
  );
};
