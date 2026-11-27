import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: 'cyan' | 'gold' | 'lime';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  accent = 'cyan',
}) => {
  const accentColor =
    accent === 'lime'
      ? 'text-novair-lime bg-novair-lime'
      : accent === 'gold'
        ? 'text-gold-eng bg-gold-eng'
        : 'text-cyan-ice bg-cyan-ice';

  const [textClass, dotClass] = accentColor.split(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-3xl mb-10 sm:mb-14"
    >
      <div className="inline-flex items-center gap-2.5 mb-3">
        <span className={`w-2 h-2 rounded-full ${dotClass}`} />
        <span className={`font-mono text-xs tracking-[0.22em] uppercase font-medium ${textClass}`}>
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base lg:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
