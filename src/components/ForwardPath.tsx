import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Pause, Play, type LucideIcon } from 'lucide-react';

interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

/** Five strengths as a staircase that climbs forward. */
export const ForwardPath: React.FC<{ steps: Step[] }> = ({ steps }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const running = inView && !reduced && !paused && !hovered;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % steps.length), 2600);
    return () => window.clearTimeout(timer);
  }, [running, active, steps.length]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2C36] to-[#163F4D] px-4 pt-12 pb-4 sm:px-6 sm:pb-6 lg:pt-10"
    >
      <ol className="grid grid-cols-1 gap-7 lg:grid-cols-5 lg:items-end lg:gap-3">
        {steps.map(({ icon: Icon, title, text }, i) => {
          const current = i === active;
          return (
            <li
              key={title}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              // each step stands a little higher than the one before
              style={{ '--rise': `${i * 2.25}rem` } as React.CSSProperties}
              className="relative flex flex-col"
            >
              {current && (
                <motion.span
                  layoutId="forward-marker"
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  aria-hidden="true"
                  className="absolute -top-5 left-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#FFD48A] text-[#0F2C36] shadow-[0_0_20px_rgba(255,212,138,0.6)]"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </motion.span>
              )}
              <div className={`h-full lg:h-[17.5rem] xl:h-[13.5rem] rounded-2xl border p-4 pt-6 transition-colors duration-500 ${current ? 'border-[#FFD48A] bg-white' : 'border-white/15 bg-white/5'}`}>
                <span className="flex items-center justify-between">
                  <Icon className={`h-5 w-5 ${current ? 'text-[#0B7A73]' : 'text-[#6FE3D8]'}`} aria-hidden="true" />
                  <span aria-hidden="true" className={`text-2xl font-bold ${current ? 'text-[#0F2C36]/15' : 'text-white/15'}`}>0{i + 1}</span>
                </span>
                <h3 className={`mt-3 text-sm font-bold leading-snug ${current ? 'text-[#0F2C36]' : 'text-white'}`}>{title}</h3>
                <p className={`mt-1.5 text-xs leading-relaxed ${current ? 'text-[#667487]' : 'text-white/70'}`}>{text}</p>
              </div>
              {/* the riser under each step, lit once the arrow has passed it */}
              <div
                aria-hidden="true"
                className={`hidden lg:block mt-2 h-[var(--rise)] min-h-1.5 rounded-lg transition-colors duration-500 ${i <= active ? 'bg-gradient-to-b from-[#6FE3D8]/60 to-[#6FE3D8]/5' : 'bg-white/5'}`}
              />
            </li>
          );
        })}
      </ol>

      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? 'Play the step animation' : 'Pause the step animation'}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 text-white/70 hover:text-white"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  );
};
