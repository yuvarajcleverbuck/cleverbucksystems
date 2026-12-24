import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Building2, Layers, Stethoscope } from 'lucide-react';
import { CORPORATE_EASE } from './MotionPrimitives';

const DURATION_MS = 3000;

// Flat-topped on the sides like the hexagon in the logo
const HEXAGON = 'M160 20 L281 90 L281 230 L160 300 L39 230 L39 90 Z';

const DIVISIONS = [
  { label: 'Healthcare RCM', icon: Stethoscope },
  { label: 'Title Services', icon: Building2 },
  { label: 'Rebar Detailing', icon: Layers },
];

/** Short opening screen for the home page: the logo assembles, then the three divisions appear. */
export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const done = useRef(onComplete);
  done.current = onComplete;

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => done.current(), reduced ? 900 : DURATION_MS);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && done.current();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, []);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.45, ease: CORPORATE_EASE }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-[#0F2C36] px-6 text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(520px_circle_at_50%_40%,rgba(11,122,115,0.55),transparent)]" />

      <div className="relative w-64 h-64 sm:w-72 sm:h-72">
        <svg viewBox="0 0 320 320" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <motion.path
            d={HEXAGON}
            fill="none"
            stroke="#6FE3D8"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />
        </svg>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: CORPORATE_EASE }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="rounded-3xl bg-white px-5 py-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)]">
            <img src="/assets/aistudio/cleverbuck-logo.png" alt="Cleverbuck Systems" className="h-28 sm:h-32 w-auto" />
          </span>
        </motion.div>
      </div>

      <ul className="relative flex flex-wrap justify-center gap-3">
        {DIVISIONS.map(({ label, icon: Icon }, i) => (
          <motion.li
            key={label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 1.1 + i * 0.18, ease: CORPORATE_EASE }}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold"
          >
            <Icon className="w-4 h-4 text-[#6FE3D8]" aria-hidden="true" />
            {label}
          </motion.li>
        ))}
      </ul>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.7 }}
        className="relative max-w-md text-center text-base sm:text-lg font-semibold text-balance"
      >
        Precision Outsourcing Across <span className="text-[#6FE3D8]">Healthcare RCM, Title &amp; Rebar</span> Operations.
      </motion.p>

      <button
        type="button"
        onClick={onComplete}
        className="absolute bottom-6 right-6 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/80 hover:bg-white/10"
      >
        Skip
      </button>
    </motion.div>
  );
};
