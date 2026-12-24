import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Building2, HardHat, Hospital, Scale, ShieldPlus, Stethoscope } from 'lucide-react';
import { PageId } from '../types';
import { IMAGES, INDUSTRIES, SERVICES_DATA } from '../data/companyData';
import { FallbackImage } from './FallbackImage';
import { PageLink } from './PageLink';
import { CORPORATE_EASE } from './MotionPrimitives';

// Same order as INDUSTRIES
const DETAILS: { icon: typeof Hospital; services: PageId[]; image: string; alt: string }[] = [
  { icon: Hospital, image: IMAGES.healthcareRcm, alt: 'Billing specialist reviewing claims analytics', services: ['medical-billing', 'medical-coding', 'medical-transcription', 'denial-management'] },
  { icon: Stethoscope, image: IMAGES.medicalTranscription, alt: 'Specialist transcribing clinical documentation', services: ['medical-billing', 'medical-coding'] },
  { icon: ShieldPlus, image: IMAGES.healthcareRcm, alt: 'Specialist reviewing healthcare claims', services: ['denial-management'] },
  { icon: Building2, image: IMAGES.titleAbstract, alt: 'Title abstract and recorded property documents', services: ['title-services'] },
  { icon: Scale, image: IMAGES.titleAbstract, alt: 'Professional examining property records', services: ['title-services'] },
  { icon: HardHat, image: IMAGES.commercialRebar, alt: 'Reinforcement steel on a construction site', services: ['rebar-services'] },
];

/** Pick a type of organisation to see what Cleverbuck does for it. */
export const IndustrySwitchboard: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [index, setIndex] = useState(0);
  const active = INDUSTRIES[index];
  const { icon: ActiveIcon, services, image, alt } = DETAILS[index];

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

      <div className="lg:col-span-7 overflow-hidden rounded-3xl bg-[#0F2C36] text-white" aria-live="polite">
        <div className="relative aspect-[16/8] overflow-hidden">
          <motion.div key={image} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="h-full w-full">
            <FallbackImage src={image} alt={alt} className="drift h-full w-full object-cover" />
          </motion.div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0F2C36] to-transparent" />
        </div>
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: CORPORATE_EASE }}
          className="relative -mt-10 flex flex-col gap-4 p-6 sm:p-8"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B7A73] text-white shadow-lg">
            <ActiveIcon className="w-7 h-7" aria-hidden="true" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6FE3D8]">{active.name}</p>
          <h3 className="text-2xl font-bold text-balance">{active.headline}</h3>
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
