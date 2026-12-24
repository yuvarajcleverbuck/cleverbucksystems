import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Cctv, ClipboardCheck, GraduationCap, KeyRound, Lock, Server, ShieldCheck } from 'lucide-react';
import { DATA_SECURITY_CONTROLS } from '../data/companyData';

// Same order as DATA_SECURITY_CONTROLS
const ICONS = [Lock, Server, KeyRound, GraduationCap, Cctv, ClipboardCheck];
const WORKFLOW = ['Encrypted intake', 'Access limited to assigned staff', 'Supervisor quality review', 'Delivery to your team'];
const TOTAL = DATA_SECURITY_CONTROLS.length;

/** A shield that fills as each safeguard around it lights up. */
export const SecurityShowcase: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [lit, setLit] = useState(0); // how many safeguards are on

  useEffect(() => {
    if (!inView || reduced) return;
    const timer = window.setTimeout(() => setLit((n) => (n >= TOTAL ? 0 : n + 1)), lit >= TOTAL ? 3500 : 800);
    return () => window.clearTimeout(timer);
  }, [inView, reduced, lit]);

  const count = reduced ? TOTAL : lit;

  const card = (i: number) => {
    const control = DATA_SECURITY_CONTROLS[i];
    const Icon = ICONS[i % ICONS.length];
    const on = i < count;
    return (
      <div key={control.title} className={`rounded-2xl border p-4 transition-[border-color,background-color,box-shadow] duration-500 ${on ? 'border-[#6FE3D8]/70 bg-white/10 shadow-[0_0_24px_rgba(111,227,216,0.12)]' : 'border-white/10 bg-white/5'}`}>
        <h3 className="flex items-center gap-2.5 text-sm font-bold text-white">
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${on ? 'bg-[#6FE3D8] text-[#0F2C36]' : 'bg-white/10 text-[#6FE3D8]'}`}>
            <Icon className="w-4 h-4" aria-hidden="true" />
          </span>
          {control.title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-white/75">{control.description}</p>
      </div>
    );
  };

  return (
    <div ref={ref} className="space-y-8">
      <ol className="grid grid-cols-1 sm:grid-cols-4 gap-3" aria-label="How your information moves">
        {WORKFLOW.map((step, i) => (
          <li key={step} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B7A73]">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_15rem_1fr] items-center gap-4 lg:gap-6">
        <div className="order-2 lg:order-1 space-y-4">{[0, 1, 2].map(card)}</div>
        <div aria-hidden="true" className="order-1 lg:order-2 relative mx-auto flex h-48 w-48 lg:h-60 lg:w-60 items-center justify-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
            <motion.circle cx="50" cy="50" r="46" fill="none" stroke="#6FE3D8" strokeWidth="3" strokeLinecap="round" initial={false} animate={{ pathLength: count / TOTAL, opacity: count ? 1 : 0 }} transition={{ duration: 0.6 }} />
          </svg>
          <div className="cta-pulse flex h-32 w-32 lg:h-40 lg:w-40 items-center justify-center rounded-full bg-[#0B7A73]">
            <ShieldCheck className="w-16 h-16 lg:w-20 lg:h-20 text-white" strokeWidth={1.4} />
          </div>
        </div>
        <div className="order-3 space-y-4">{[3, 4, 5].map(card)}</div>
      </div>
    </div>
  );
};
