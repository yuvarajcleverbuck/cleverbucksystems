import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FileCheck2, FileText, HeartPulse, Home, Layers, Ruler } from 'lucide-react';

// One continuous line: a heartbeat (healthcare) becomes rooftops (title), then a steel frame (rebar)
const LINE =
  'M0 112 H110 L126 112 138 88 154 134 172 40 190 124 202 112 H300 L312 100 326 112 H356 L368 92 380 128 396 58 412 122 424 112 H520' +
  ' V84 L556 54 592 84 V112 H628 V70 L676 32 724 70 V112 H758 V90 L786 66 814 90 V112 H960' +
  ' V26 H1010 V112 V54 H1060 V112 V12 H1110 V112 V40 H1160 V112 V68 H1210 V112 H1440';
const FRAME = 'M960 54 H1210 M960 82 H1160 M985 26 V112 M1035 54 V112 M1085 12 V112 M1135 40 V112';

const LABELS = [[260, 'HEALTHCARE'], [686, 'REAL ESTATE & TITLE'], [1085, 'REBAR']] as const;

const FLOATING = [
  { Icon: HeartPulse, at: 'left-[4%] top-[12%]', delay: 0 },
  { Icon: FileCheck2, at: 'left-[43%] top-[7%]', delay: 1.4 },
  { Icon: Home, at: 'left-[45%] top-[65%]', delay: 2.8 },
  { Icon: FileText, at: 'left-[3%] top-[62%]', delay: 0.7 },
  { Icon: Ruler, at: 'right-[4%] top-[10%]', delay: 2.1 },
  { Icon: Layers, at: 'right-[3%] top-[55%]', delay: 3.5 },
];

/** Moving background for the home hero. Decoration only. */
export const HeroBackdrop: React.FC = () => {
  const reduced = useReducedMotion();

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-grid absolute inset-0" />

      {FLOATING.map(({ Icon, at, delay }) => (
        <motion.span
          key={at}
          animate={reduced ? undefined : { y: [0, -14, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 7, delay, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute hidden lg:flex [@media(max-height:749px)]:!hidden h-11 w-11 items-center justify-center rounded-xl border border-[#6FE3D8]/20 bg-white/5 text-[#6FE3D8]/50 ${at}`}
        >
          <Icon className="h-5 w-5" />
        </motion.span>
      ))}

      <div className="absolute inset-x-0 bottom-0">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block w-full h-10 sm:h-16 lg:h-[clamp(56px,10vh,120px)]" fill="none">
          <path d={LINE} stroke="#6FE3D8" strokeOpacity="0.28" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={FRAME} stroke="#6FE3D8" strokeOpacity="0.16" strokeWidth="1" />
          {/* two lights running along the line */}
          <path d={LINE} pathLength={100} className="work-light" stroke="#6FE3D8" strokeWidth="2.5" strokeLinecap="round" />
          <path d={LINE} pathLength={100} className="work-light work-light-late" stroke="#FFD48A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="relative hidden md:block h-6">
          {LABELS.map(([x, label]) => (
            <span key={label} style={{ left: `${(x / 1440) * 100}%` }} className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-[11px] font-bold tracking-[0.25em] text-white/45">
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
