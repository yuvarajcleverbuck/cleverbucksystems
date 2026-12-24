import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ClipboardList, FileText, PackageCheck, SlidersHorizontal, Workflow } from 'lucide-react';
import { HOW_WE_WORK_STEPS } from '../data/companyData';

const ICONS = [ClipboardList, SlidersHorizontal, Workflow, PackageCheck];

/** A document that travels through the four stages as the visitor scrolls. */
export const ProcessFlow: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] });
  const across = useTransform(scrollYProgress, [0, 1], ['12.5%', '87.5%']);
  const down = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  const [reached, setReached] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setReached(Math.round(v * 3)));
  const current = reduced ? 3 : reached;

  const paper = (
    <span className="flex h-9 w-8 items-center justify-center rounded-md border-2 border-[#0B7A73] bg-white text-[#0B7A73] shadow-lg">
      <FileText className="w-4 h-4" />
    </span>
  );

  return (
    <div ref={ref} className="relative pt-0 lg:pt-12">
      {/* wide screens: the document rides a line across the top */}
      <div aria-hidden="true" className="hidden lg:block">
        <div className="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 bg-[#CBD5E1]" />
        {!reduced && (
          <motion.div style={{ left: across }} className="absolute top-0 -ml-4">
            {paper}
          </motion.div>
        )}
        <motion.div style={{ scaleX: reduced ? 1 : scrollYProgress }} className="absolute left-[12.5%] right-[12.5%] top-4 h-0.5 origin-left bg-[#0B7A73]" />
      </div>
      {/* phones: down the left */}
      <div aria-hidden="true" className="absolute left-7 top-7 bottom-16 lg:hidden">
        <div className="absolute inset-y-0 w-0.5 bg-[#CBD5E1]" />
        <motion.div style={{ height: reduced ? '100%' : down }} className="absolute top-0 w-0.5 bg-[#0B7A73]" />
      </div>

      <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-6">
        {HOW_WE_WORK_STEPS.map((step, i) => {
          const Icon = ICONS[i % ICONS.length];
          const on = i <= current;
          return (
            <li key={step.stepNumber} className="flex lg:flex-col items-start lg:items-center gap-4 lg:text-center">
              <span className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl shadow-md transition-[background-color,color,transform] duration-300 ${on ? 'bg-[#0F2C36] text-[#6FE3D8] scale-110' : 'bg-white text-[#94A3B8] border border-[#E2E8F0]'}`}>
                <Icon className="w-6 h-6" aria-hidden="true" />
                <span className={`absolute -top-2 -right-2 rounded-full px-1.5 py-0.5 text-[10px] font-bold text-white ${on ? 'bg-[#0B7A73]' : 'bg-[#94A3B8]'}`}>{step.stepNumber}</span>
              </span>
              <div>
                <h3 className="text-base font-bold text-[#0F2C36] leading-snug">{step.title}</h3>
                <p className="mt-2 text-xs text-[#667487] leading-relaxed">{step.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
