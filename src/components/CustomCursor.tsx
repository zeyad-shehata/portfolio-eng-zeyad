import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Precision spring-tracked desktop cursor ring that adapts to interactive hover targets
 * and shifts accent palette inside the NOVAIR showcase. Hidden on touch / reduced motion.
 */
export const CustomCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inNovair, setInNovair] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, [role="tab"], input, textarea'));
      setHovered(interactive);
      setInNovair(Boolean(target?.closest('#novair')));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const ringColor = inNovair ? 'rgba(200, 241, 53, 0.7)' : 'rgba(56, 189, 248, 0.65)';
  const dotBg = inNovair ? '#C8F135' : '#38BDF8';

  return (
    <>
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: hovered ? 44 : 26,
          height: hovered ? 44 : 26,
          borderColor: ringColor,
          backgroundColor: hovered
            ? inNovair
              ? 'rgba(200, 241, 53, 0.08)'
              : 'rgba(56, 189, 248, 0.08)'
            : 'transparent',
        }}
        transition={{ duration: 0.16 }}
        className="pointer-events-none fixed top-0 left-0 z-[110] -translate-x-1/2 -translate-y-1/2 rounded-full border mix-blend-screen"
        aria-hidden="true"
      />
      <motion.div
        style={{ x: mouseX, y: mouseY, backgroundColor: dotBg }}
        className="pointer-events-none fixed top-0 left-0 z-[110] -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
        aria-hidden="true"
      />
    </>
  );
};
