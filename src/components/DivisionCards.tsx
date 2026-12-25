import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Building2, Check, Layers, Stethoscope } from 'lucide-react';
import { PageId } from '../types';
import { IMAGES } from '../data/companyData';
import { FallbackImage } from './FallbackImage';
import { PageLink } from './PageLink';
import { revealOnPhone } from './revealOnPhone';

const DIVISIONS: {
  title: string;
  audience: string;
  headline: string;
  icon: typeof Layers;
  image: string;
  alt: string;
  page: PageId;
  services: [string, PageId][];
}[] = [
  {
    title: 'Healthcare Revenue Cycle Management',
    audience: 'Hospitals, clinics & payers',
    headline: 'Turning Healthcare Complexity Into Operational Clarity.',
    icon: Stethoscope,
    image: IMAGES.healthcareRcm,
    alt: 'Specialist reviewing medical claims on screen',
    page: 'medical-billing',
    services: [
      ['Medical Billing & RCM', 'medical-billing'],
      ['Medical Coding', 'medical-coding'],
      ['Medical Transcription', 'medical-transcription'],
      ['Denial Management & Payer Support', 'denial-management'],
    ],
  },
  {
    title: 'Real Estate & Title Support',
    audience: 'Title firms, lenders & attorneys',
    headline: 'Clarity Behind Every Property Transaction.',
    icon: Building2,
    image: IMAGES.titleAbstract,
    alt: 'Property title abstract and recorded documents on a desk',
    page: 'title-services',
    services: [
      ['Title Search & Abstracting', 'title-services'],
      ['Title Examination', 'title-services'],
    ],
  },
  {
    title: 'Rebar Estimation & Detailing',
    audience: 'Contractors & fabricators',
    headline: 'Precision Engineered Into Every Structure.',
    icon: Layers,
    image: IMAGES.rebarDetailing,
    alt: 'Rebar shop drawing with a scale ruler and pencil',
    page: 'rebar-services',
    services: [
      ['Quantity Take-offs', 'rebar-services'],
      ['2D Shop & Placing Drawings', 'rebar-services'],
      ['Bar Bending Schedules', 'rebar-services'],
    ],
  },
];

/** Three panels: the open one widens and shows its services. Hover, tap or keyboard. */
export const DivisionCards: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex flex-col lg:flex-row gap-3 lg:h-[34rem]">
      {DIVISIONS.map(({ title, audience, headline, icon: Icon, image, alt, page, services }, i) => {
        const active = i === open;
        return (
          <article
            key={title}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
            // A tap anywhere on a closed card opens it; on a phone the card then moves up to sit under the header
            onClick={(e) => {
              if (active) return;
              setOpen(i);
              revealOnPhone(e.currentTarget);
            }}
            className={`relative isolate flex scroll-mt-[6rem] flex-col justify-end overflow-hidden rounded-3xl bg-[#0F2C36] text-white transition-[flex-grow] duration-500 ease-out lg:basis-0 ${
              active ? 'min-h-[31rem] lg:min-h-0 lg:grow-[3]' : 'min-h-[9rem] cursor-pointer lg:min-h-0 lg:grow'
            }`}
          >
            <FallbackImage src={image} alt={alt} className={`absolute inset-0 -z-10 h-full w-full object-cover ${active ? 'drift' : ''}`} />
            <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t from-[#0F2C36] ${active ? 'via-[#0F2C36]/85 to-[#0F2C36]/10' : 'via-[#0F2C36]/70 to-[#0F2C36]/40'}`} />
            <div className="p-5 sm:p-7">
              <h3>
                <button type="button" aria-expanded={active} onFocus={(e) => e.currentTarget.matches(':focus-visible') && setOpen(i)} className="flex w-full items-center gap-3 text-left">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${active ? 'bg-[#6FE3D8] text-[#0F2C36]' : 'bg-white text-[#0B7A73]'}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-lg font-bold leading-snug">{title}</span>
                </button>
              </h3>
              {active && (
                <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.35 }}>
                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#6FE3D8]">{audience}</p>
                  <p className="mt-1 max-w-md text-xl font-bold leading-snug text-balance">{headline}</p>
                  <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                    {services.map(([name, target]) => (
                      <li key={name}>
                        <PageLink page={target} onFollow={() => onNavigate(target)} className="group/item flex items-center gap-2 py-2 text-sm text-white/90 hover:text-[#6FE3D8]">
                          <Check className="w-4 h-4 shrink-0 text-[#6FE3D8]" aria-hidden="true" />
                          <span className="flex-1">{name}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover/item:translate-x-1" aria-hidden="true" />
                        </PageLink>
                      </li>
                    ))}
                  </ul>
                  <PageLink page={page} onFollow={() => onNavigate(page)} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#0B7A73] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#08615B]">
                    Explore this division <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </PageLink>
                </motion.div>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
};
