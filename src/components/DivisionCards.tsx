import React from 'react';
import { ArrowRight, Building2, Check, Layers, Stethoscope } from 'lucide-react';
import { PageId } from '../types';
import { IMAGES } from '../data/companyData';
import { FallbackImage } from './FallbackImage';
import { PageLink } from './PageLink';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';

const DIVISIONS: {
  title: string;
  audience: string;
  headline: string;
  icon: typeof Layers;
  image: string;
  alt: string;
  accent: string;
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
    accent: 'border-t-[#0B7A73]',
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
    accent: 'border-t-[#163F4D]',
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
    accent: 'border-t-[#3F938F]',
    page: 'rebar-services',
    services: [
      ['Quantity Take-offs', 'rebar-services'],
      ['2D Shop & Placing Drawings', 'rebar-services'],
      ['Bar Bending Schedules', 'rebar-services'],
    ],
  },
];

/** The three business divisions, each with its own services. */
export const DivisionCards: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => (
  <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {DIVISIONS.map(({ title, audience, headline, icon: Icon, image, alt, accent, page, services }) => (
      <StaggerItem key={title} className="h-full">
        <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-t-4 border-[#E2E8F0] ${accent} bg-white shadow-xs transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl`}>
          <div className="relative aspect-[16/10] overflow-hidden bg-[#0F2C36]">
            <FallbackImage src={image} alt={alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute left-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#0B7A73] shadow-md">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B7A73]">{audience}</p>
            <h3 className="mt-1 text-lg font-bold leading-snug text-[#0F2C36]">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#667487]">{headline}</p>
            <ul className="mt-3 flex-1 space-y-1">
              {services.map(([name, target]) => (
                <li key={name}>
                  <PageLink page={target} onFollow={() => onNavigate(target)} className="group/item flex items-center gap-2 rounded-lg py-1.5 text-sm text-[#263445] hover:text-[#0B7A73]">
                    <Check className="w-4 h-4 shrink-0 text-[#0B7A73]" aria-hidden="true" />
                    <span className="flex-1">{name}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#94A3B8] transition-transform group-hover/item:translate-x-1" aria-hidden="true" />
                  </PageLink>
                </li>
              ))}
            </ul>
            <PageLink page={page} onFollow={() => onNavigate(page)} className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F2C36] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B7A73]">
              Explore this division <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </PageLink>
          </div>
        </article>
      </StaggerItem>
    ))}
  </StaggerGrid>
);
