import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Building2, Layers, Stethoscope } from 'lucide-react';
import { CORPORATE_EASE } from './MotionPrimitives';

const DURATION_MS = 4400;

// Flat-topped on the sides like the hexagon in the logo
const HEXAGON = 'M160 20 L281 90 L281 230 L160 300 L39 230 L39 90 Z';

const DIVISIONS = [
  { label: 'Healthcare RCM', icon: Stethoscope },
  { label: 'Title Services', icon: Building2 },
  { label: 'Rebar Detailing', icon: Layers },
];

// two lines, with the second as the one that stands out
const TAGLINE = [
  { text: 'Precision That Powers' },
  { text: 'Better Business Operations.', lit: true },
];

/** Short opening screen for the home page: the three divisions flow in and form the logo. */
export const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const done = useRef(onComplete);
  done.current = onComplete;
  const reduced = useReducedMotion();
  // where each division starts, kept inside narrow screens
  const side = Math.min(230, window.innerWidth / 2 - 36);
  const starts = [{ x: -side, y: -130 }, { x: side, y: -130 }, { x: 0, y: 210 }];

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
      // the screen closes like a lens to reveal the site
      initial={{ clipPath: 'circle(150% at 50% 42%)' }}
      exit={reduced ? { opacity: 0 } : { clipPath: 'circle(0% at 50% 42%)' }}
      transition={{ duration: 0.7, ease: CORPORATE_EASE }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 overflow-hidden bg-[#0F2C36] px-6 text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(520px_circle_at_50%_40%,rgba(11,122,115,0.55),transparent)]" />

      <div aria-hidden="true" className="hero-grid absolute inset-0" />

      <div className="relative w-64 h-64 sm:w-72 sm:h-72">
        {/* each division travels in along its own line of light */}
        {!reduced && DIVISIONS.map(({ label, icon: Icon }, i) => {
          const { x, y } = starts[i];
          return (
            <React.Fragment key={label}>
              <motion.span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-0.5 origin-left rounded-full bg-gradient-to-r from-transparent to-[#6FE3D8]"
                style={{ width: Math.hypot(x, y), rotate: `${(Math.atan2(y, x) * 180) / Math.PI}deg` }}
                initial={{ scaleX: 1, opacity: 0 }}
                animate={{ scaleX: [1, 1, 0], opacity: [0, 0.8, 0] }}
                transition={{ duration: 1.3, times: [0, 0.45, 1], delay: i * 0.08 }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 z-10 -ml-6 -mt-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#6FE3D8]/60 bg-[#163F4D] text-[#6FE3D8] shadow-[0_0_24px_rgba(111,227,216,0.45)]"
                initial={{ x, y, opacity: 0, scale: 0.6 }}
                animate={{ x: [x, x, 0], y: [y, y, 0], opacity: [0, 1, 0], scale: [0.6, 1, 0.3] }}
                transition={{ duration: 1.3, times: [0, 0.4, 1], delay: i * 0.08, ease: 'easeInOut' }}
              >
                <Icon className="w-6 h-6" />
              </motion.span>
            </React.Fragment>
          );
        })}

        <svg viewBox="0 0 320 320" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
          <motion.path
            d={HEXAGON}
            fill="none"
            stroke="#6FE3D8"
            strokeWidth="2.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7, ease: 'easeInOut' }}
          />
          {/* two rings ripple out as the logo lands */}
          {!reduced && [0, 0.18].map((delay) => (
            <motion.path
              key={delay}
              d={HEXAGON}
              fill="none"
              stroke="#FFD48A"
              strokeWidth="2"
              style={{ originX: '50%', originY: '50%' }}
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: 1.55, opacity: [0, 0.9, 0] }}
              transition={{ duration: 0.9, delay: 1.35 + delay, ease: 'easeOut' }}
            />
          ))}
        </svg>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 15 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="rounded-3xl bg-white px-5 py-4 shadow-[0_0_60px_rgba(111,227,216,0.45)]">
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
            transition={{ duration: 0.45, delay: 1.5 + i * 0.12, ease: CORPORATE_EASE }}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold"
          >
            <Icon className="w-4 h-4 text-[#6FE3D8]" aria-hidden="true" />
            {label}
          </motion.li>
        ))}
      </ul>

      <p className="relative max-w-4xl text-center font-bold tracking-tight text-balance">
        {TAGLINE.map(({ text, lit }, i) => (
          <motion.span
            key={text}
            initial={{ opacity: 0, y: 22, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 1.9 + i * 0.3, ease: CORPORATE_EASE }}
            className={`block ${lit ? 'my-1 text-2xl sm:text-4xl lg:text-5xl' : 'text-lg sm:text-2xl text-white'}`}
          >
            {lit ? (
              <span className="relative inline-block pb-2">
                <span className="bg-gradient-to-r from-[#6FE3D8] via-white to-[#FFD48A] bg-clip-text text-transparent">{text}</span>
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 2.7, ease: CORPORATE_EASE }}
                  className="absolute inset-x-0 bottom-0 h-1 origin-left rounded-full bg-gradient-to-r from-[#6FE3D8] to-[#FFD48A]"
                />
              </span>
            ) : (
              text
            )}
          </motion.span>
        ))}
      </p>

      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: DURATION_MS / 1000, ease: 'linear' }}
        className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-[#6FE3D8] to-[#FFD48A]"
      />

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
