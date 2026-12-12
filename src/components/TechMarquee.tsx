import React from 'react';
import { motion } from 'framer-motion';

const STACK_ITEMS = [
  'Python',
  'C++23',
  'TypeScript',
  'React',
  'Computer Vision',
  'Machine Learning',
  'Flask & FastAPI',
  'C# / .NET',
  'Firebase Firestore',
  'PostgreSQL & Redis',
  'Docker',
  'AWS Athena & Glue',
  'Hyprland & Qt6/QML',
  'NOVAIR',
];

export const TechMarquee: React.FC = () => {
  const doubled = [...STACK_ITEMS, ...STACK_ITEMS];
  return (
    <div
      className="relative py-5 border-y border-white/10 bg-[#0A0D14]/80 overflow-hidden select-none"
      aria-label="Core engineering technologies"
      dir="ltr"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#07080D] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#07080D] to-transparent z-10" />
      <motion.div
        className="flex items-center gap-6 whitespace-nowrap w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
      >
        {doubled.map((item, i) => (
          <div key={i} className="inline-flex items-center gap-6">
            <span className="font-mono text-xs sm:text-sm tracking-wider text-slate-300/90 hover:text-cyan-ice transition-colors">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-ice/50" aria-hidden="true" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};
