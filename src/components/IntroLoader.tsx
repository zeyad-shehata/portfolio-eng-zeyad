import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZSMonogram } from './Monograms';

export const IntroLoader: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reduced;
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 780);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian cursor-pointer"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <ZSMonogram className="w-16 h-16 drop-shadow-[0_0_28px_rgba(56,189,248,0.35)]" />
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.28em] text-slate-300 uppercase">
              <span>ENG. ZEYAD</span>
              <span className="h-1 w-1 rounded-full bg-cyan-ice" />
              <span className="text-cyan-ice">AI &amp; SOFTWARE</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
