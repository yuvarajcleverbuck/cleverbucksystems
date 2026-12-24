import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Building2, HardHat, Hospital, Scale, ShieldPlus, Stethoscope } from 'lucide-react';
import { PageId } from '../types';
import { INDUSTRIES, SERVICES_DATA } from '../data/companyData';
import { PageLink } from './PageLink';
import { CORPORATE_EASE } from './MotionPrimitives';

// Same order as INDUSTRIES
const DETAILS: { icon: typeof Hospital; services: PageId[] }[] = [
  { icon: Hospital, services: ['medical-billing', 'medical-coding', 'medical-transcription', 'denial-management'] },
  { icon: Stethoscope, services: ['medical-billing', 'medical-coding'] },
  { icon: ShieldPlus, services: ['denial-management'] },
  { icon: Building2, services: ['title-services'] },
  { icon: Scale, services: ['title-services'] },
  { icon: HardHat, services: ['rebar-services'] },
];

/** Pick a type of organisation to see what Cleverbuck does for it. */
export const IndustrySwitchboard: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [index, setIndex] = useState(0);
  const active = INDUSTRIES[index];
  const { icon: ActiveIcon, services } = DETAILS[index];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
      <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2">
        {INDUSTRIES.map((industry, i) => {
          const Icon = DETAILS[i].icon;
          const selected = i === index;
          return (
            <button
              key={industry.name}
              type="button"
              aria-pressed={selected}
              onClick={() => setIndex(i)}
              className={`flex items-center gap-3 rounded-xl border p-3 text-left text-xs sm:text-sm font-semibold transition-colors ${
                selected ? 'border-[#0B7A73] bg-[#E6F4F3] text-[#0F2C36]' : 'border-[#E2E8F0] bg-white text-[#263445] hover:border-[#0B7A73]'
              }`}
            >
              <Icon className="w-5 h-5 shrink-0 text-[#0B7A73]" aria-hidden="true" />
              {industry.name}
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-[#0F2C36] p-6 sm:p-10 text-white" aria-live="polite">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(420px_circle_at_90%_0%,rgba(11,122,115,0.6),transparent)]" />
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: CORPORATE_EASE }}
          className="relative h-full flex flex-col justify-center gap-4"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#6FE3D8]">
            <ActiveIcon className="w-7 h-7" aria-hidden="true" />
          </span>
          <h3 className="text-2xl font-bold text-balance">{active.name}</h3>
          <p className="text-sm text-white/80 leading-relaxed">{active.description}</p>
          <ul className="flex flex-wrap gap-2">
            {services.map((page) => (
              <li key={page}>
                <PageLink
                  page={page}
                  onFollow={() => onNavigate(page)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold hover:bg-white/15"
                >
                  {SERVICES_DATA[page].shortTitle} <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </PageLink>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
};
