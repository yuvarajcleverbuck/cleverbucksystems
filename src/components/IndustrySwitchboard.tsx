import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, HardHat, Hospital, Pause, Play, Scale, ShieldPlus, Stethoscope } from 'lucide-react';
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

const STAY = 4.5; // seconds on each organisation type

const LINE = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.35, ease: CORPORATE_EASE } },
};

/** Pick a type of organisation to see what Cleverbuck does for it. */
export const IndustrySwitchboard: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [index, setIndex] = useState(0);
  const active = INDUSTRIES[index];
  const { icon: ActiveIcon, services, image, alt } = DETAILS[index];
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const running = inView && !reduced && !paused && !hovered;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % INDUSTRIES.length), STAY * 1000);
    return () => window.clearTimeout(timer);
  }, [running, index]);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6"
    >
      <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 lg:grid-rows-6 gap-2">
        {INDUSTRIES.map((industry, i) => {
          const Icon = DETAILS[i].icon;
          const selected = i === index;
          return (
            <button
              key={industry.name}
              type="button"
              aria-pressed={selected}
              onClick={() => setIndex(i)}
              className={`relative overflow-hidden flex items-center gap-3 rounded-xl border p-3 lg:py-2 lg:px-4 text-left text-xs sm:text-sm font-semibold transition-colors ${
                selected ? 'border-[#0B7A73] text-[#0F2C36]' : 'border-[#E2E8F0] bg-white text-[#263445] hover:border-[#0B7A73]'
              }`}
            >
              {selected && (
                <motion.span layoutId="industry-highlight" transition={{ type: 'spring', stiffness: 260, damping: 28 }} aria-hidden="true" className="absolute inset-0 bg-[#E6F4F3]" />
              )}
              <motion.span animate={{ scale: selected ? 1.2 : 1 }} className="relative shrink-0 text-[#0B7A73]" aria-hidden="true">
                <Icon className="w-5 h-5" />
              </motion.span>
              <span className="relative">{industry.name}</span>
              {selected && running && (
                <motion.span
                  key={`bar-${index}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: STAY, ease: 'linear' }}
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#0B7A73]"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-[#0F2C36] text-white lg:flex lg:flex-col lg:justify-end lg:h-[clamp(390px,calc(100svh-290px),460px)]" aria-live={running ? 'off' : 'polite'}>
        <div className="relative aspect-[16/8] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
          <motion.div key={image} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="h-full w-full">
            <FallbackImage src={image} alt={alt} className="drift h-full w-full object-cover" />
          </motion.div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0F2C36] to-transparent lg:via-[#0F2C36]/85 lg:via-55%" />
        </div>
        <motion.div
          key={index}
          initial="hidden"
          animate="shown"
          variants={{ shown: { transition: { staggerChildren: 0.08 } } }}
          className="relative -mt-10 lg:mt-0 flex flex-col gap-4 lg:gap-2.5 p-6 sm:p-8 lg:p-7"
        >
          <motion.span variants={LINE} className="flex h-14 w-14 lg:h-11 lg:w-11 items-center justify-center rounded-2xl bg-[#0B7A73] text-white shadow-lg">
            <ActiveIcon className="w-7 h-7" aria-hidden="true" />
          </motion.span>
          <motion.p variants={LINE} className="text-xs font-semibold uppercase tracking-wider text-[#6FE3D8]">{active.name}</motion.p>
          <motion.h3 variants={LINE} className="text-2xl font-bold text-balance">{active.headline}</motion.h3>
          <motion.p variants={LINE} className="text-sm text-white/80 leading-relaxed">{active.description}</motion.p>
          <motion.ul variants={LINE} className="flex flex-wrap gap-2">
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
          </motion.ul>
        </motion.div>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? 'Play the industry animation' : 'Pause the industry animation'}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F2C36]/80 text-white hover:bg-[#0F2C36]"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>
    </div>
  );
};
