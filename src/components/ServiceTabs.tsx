import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight, Building2, CheckCircle, ClipboardCheck, FileSpreadsheet,
  Layers, Mic, RefreshCw, Stethoscope,
} from 'lucide-react';
import { PageId } from '../types';
import { HEALTHCARE_SERVICES_LIST, IMAGES } from '../data/companyData';
import { PageLink } from './PageLink';
import { CORPORATE_EASE } from './MotionPrimitives';

const HEALTHCARE_ICONS = [FileSpreadsheet, ClipboardCheck, Mic, RefreshCw];

const DIVISIONS = [
  {
    id: 'healthcare',
    label: 'Healthcare RCM',
    icon: Stethoscope,
    title: 'Healthcare Revenue Cycle Management',
    text: 'Full-cycle billing, clinical coding, physician transcription, and payer operations designed for hospitals, clinics, and health plans seeking reduced A/R days and higher clean-claim rates.',
    audience: 'For: Hospitals, Clinics & Payers',
    image: IMAGES.healthcareRcm,
    alt: 'Healthcare billing specialist reviewing RCM claims analytics and coding references',
    page: 'medical-billing' as PageId,
    cta: 'Explore Healthcare RCM',
  },
  {
    id: 'title',
    label: 'Title Support',
    icon: Building2,
    title: 'Real Estate & Title Support Services',
    text: 'Round-the-clock title research and examination for US attorneys, lenders, and title companies.',
    audience: 'For: Title Firms, Lenders & Attorneys',
    image: IMAGES.titleAbstract,
    alt: 'US property title abstracting documents and recorded deeds',
    page: 'title-services' as PageId,
    cta: 'View Title Support Deliverables',
    points: [
      ['Title Abstracting & Exam', 'Chain of title, open mortgages, tax checks, and Schedule A/B prep.'],
      ['Search depth', 'Current owner, two-owner, and 40/60-year chain of title searches.'],
      ['Verification', 'Mortgage and lien verification, tax status checks, and commitment preparation for US jurisdictions.'],
    ],
  },
  {
    id: 'rebar',
    label: 'Rebar Detailing',
    icon: Layers,
    title: 'Rebar Estimation, Detailing & Bar Bending Schedules',
    text: 'Precision rebar estimation and 2D shop detailing for construction contractors and steel fabricators.',
    audience: 'For: Contractors & Fabricators',
    image: IMAGES.rebarDetailing,
    alt: 'Rebar shop drawings and reinforcement detailing',
    page: 'rebar-services' as PageId,
    cta: 'View Rebar Engineering Deliverables',
    points: [
      ['Rebar Quantity Take-offs', 'Tonnage calculations in Excel, aSa estimation, and PlanSwift.'],
      ['2D Detailing', 'Clash-free, constructible placing drawings for concrete structures.'],
      ['Bar Bending Schedules', 'CRSI/ACI-compliant schedules ready for fabrication.'],
    ],
  },
];

const PAYER_POINTS = [
  'Paper-to-EDI 837 claims conversion',
  'Contract repricing & overpayment audits',
  'Rule-based auto-adjudication support',
  'Mobile & digital physician dictation intake',
];

/** One place for all three divisions: choose a tab, see its services. */
export const ServiceTabs: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [activeId, setActiveId] = useState('healthcare');
  const active = DIVISIONS.find((d) => d.id === activeId)!;

  return (
    <div>
      <div role="tablist" aria-label="Service divisions" className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
        {DIVISIONS.map(({ id, label, icon: Icon }) => {
          const selected = id === activeId;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={selected}
              aria-controls="division-panel"
              onClick={() => setActiveId(id)}
              className={`flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 rounded-2xl border px-2 py-3 sm:py-4 text-xs sm:text-sm font-bold text-center transition-all ${
                selected
                  ? 'bg-[#0F2C36] border-[#0F2C36] text-white shadow-lg'
                  : 'bg-white border-[#E2E8F0] text-[#0F2C36] hover:border-[#0B7A73]'
              }`}
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${selected ? 'bg-white/10 text-[#6FE3D8]' : 'bg-[#E6F4F3] text-[#0B7A73]'}`}>
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              {label}
            </button>
          );
        })}
      </div>

      <div id="division-panel" role="tabpanel" aria-labelledby={`tab-${activeId}`} className="rounded-3xl border border-[#E2E8F0] bg-white p-5 sm:p-8 shadow-sm">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: CORPORATE_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-5 space-y-4">
              <div className="relative overflow-hidden rounded-2xl aspect-4/3 bg-[#F1F5F9]">
                <img src={active.image} alt={active.alt} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <h3 className="text-xl font-bold text-[#0F2C36]">{active.title}</h3>
              <p className="text-sm text-[#667487] leading-relaxed">{active.text}</p>
              <p className="text-xs font-semibold text-[#0B7A73]">{active.audience}</p>
              <div className="flex flex-wrap items-center gap-3">
                <PageLink
                  page={active.page}
                  onFollow={() => onNavigate(active.page)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B7A73] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#08615B]"
                >
                  {active.cta} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </PageLink>
                <PageLink page="quote" onFollow={() => onNavigate('quote')} className="text-xs font-semibold text-[#0F2C36] underline underline-offset-4">
                  Request a Quote
                </PageLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              {active.points ? (
                <ul className="h-full grid gap-3 content-center">
                  {active.points.map(([name, detail]) => (
                    <li key={name} className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                      <CheckCircle className="w-5 h-5 shrink-0 text-[#0B7A73]" aria-hidden="true" />
                      <span>
                        <span className="block text-sm font-bold text-[#0F2C36]">{name}</span>
                        <span className="block text-xs text-[#667487] leading-relaxed mt-1">{detail}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="space-y-4">
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {HEALTHCARE_SERVICES_LIST.map((item, i) => {
                      const Icon = HEALTHCARE_ICONS[i % HEALTHCARE_ICONS.length];
                      return (
                        <li key={item.id}>
                          <PageLink
                            page={item.id}
                            onFollow={() => onNavigate(item.id)}
                            className="group flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-all hover:-translate-y-0.5 hover:border-[#0B7A73] hover:bg-white"
                          >
                            <span className="flex items-center justify-between">
                              <Icon className="w-5 h-5 text-[#0B7A73]" aria-hidden="true" />
                              <ArrowRight className="w-4 h-4 text-[#667487] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </span>
                            <span className="mt-3 block text-sm font-bold text-[#0F2C36]">{item.name}</span>
                            <span className="mt-1 block text-xs text-[#667487] leading-relaxed">{item.description}</span>
                          </PageLink>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="rounded-2xl bg-[#E6F4F3] p-4">
                    <p className="text-xs font-bold text-[#0F2C36] mb-2">Built for Clean Claims, Faster Reimbursements &amp; Payer Accuracy</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#263445]">
                      {PAYER_POINTS.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#0B7A73]" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
