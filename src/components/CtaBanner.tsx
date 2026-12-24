import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, Check, FileUp, Layers, Phone, Stethoscope } from 'lucide-react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { EmailLink } from './EmailLink';
import { PageLink } from './PageLink';
import { QUOTE_CHOICES, QuoteChoice, setQuoteChoice } from './quoteChoice';

const WORK = [
  {
    label: 'Healthcare',
    quote: { category: 'healthcare-rcm', projectType: '' } as QuoteChoice,
    icon: Stethoscope,
    send: ['Encounter notes', 'Physician dictations', 'Denied claims'],
    receive: ['Coded, submitted claims', 'Proofread transcripts', 'Appeal packages'],
  },
  {
    label: 'Title',
    quote: QUOTE_CHOICES['title-services']!,
    icon: Building2,
    send: ['Property address', 'Order details', 'Search criteria'],
    receive: ['Search reports', 'Commitment drafts', 'Indexed records'],
  },
  {
    label: 'Rebar',
    quote: QUOTE_CHOICES['rebar-services']!,
    icon: Layers,
    send: ['Structural drawings', 'Specifications', 'Addenda'],
    receive: ['Quantity take-offs', 'Shop drawings', 'Bar bending schedules'],
  },
];

const Files: React.FC<{ title: string; items: string[]; done?: boolean }> = ({ title, items, done }) => (
  <div className="w-full flex-1 rounded-2xl bg-white p-4 text-[#0F2C36] shadow-xl">
    <p className={`text-[11px] font-bold uppercase tracking-wider ${done ? 'text-[#0B7A73]' : 'text-[#667487]'}`}>{title}</p>
    <ul className="mt-2 space-y-2">
      {items.map((item, i) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, x: done ? -14 : 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: (done ? 0.6 : 0) + i * 0.15, duration: 0.35 }}
          className="flex items-center gap-2 rounded-lg bg-[#F5F7FA] px-2.5 py-2 text-xs font-semibold"
        >
          {done ? <Check className="w-3.5 h-3.5 shrink-0 text-[#0B7A73]" aria-hidden="true" /> : <FileUp className="w-3.5 h-3.5 shrink-0 text-[#667487]" aria-hidden="true" />}
          {item}
        </motion.li>
      ))}
    </ul>
  </div>
);

const Link: React.FC = () => (
  <div aria-hidden="true" className="flex shrink-0 items-center justify-center">
    <div className="flow-line-x hidden sm:block h-0.5 w-6 lg:w-8" />
    <div className="flow-line-y sm:hidden h-5 w-0.5" />
  </div>
);

/** Closing call to action: pick a kind of work and see it go in and come back. */
export const CtaBanner: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState(false);

  // Rotate on its own until the visitor picks one
  useEffect(() => {
    if (!inView || chosen || reduced) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % WORK.length), 4500);
    return () => window.clearTimeout(timer);
  }, [inView, chosen, reduced, index]);

  const work = WORK[index];

  return (
    <div ref={ref} className="relative overflow-hidden rounded-3xl bg-[#0F2C36] p-6 sm:p-10 text-white shadow-xl">
      <div aria-hidden="true" className="ambient absolute -inset-10 pointer-events-none" />
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance">Let’s Move Your Business Forward.</h2>
          <p className="text-sm text-white/80 leading-relaxed">
            Hand us the work that slows your team down. Choose an area to see what you send and what comes back.
          </p>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a kind of work">
            {WORK.map(({ label, icon: Icon }, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={i === index}
                onClick={() => { setIndex(i); setChosen(true); }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  i === index ? 'border-[#6FE3D8] bg-[#6FE3D8] text-[#0F2C36]' : 'border-white/25 text-white hover:border-white/60'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" /> {label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <PageLink page="quote" onFollow={() => { setQuoteChoice(work.quote); onNavigate('quote'); }} className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B7A73] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#08615B]">
              Request a Quote <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </PageLink>
            <PageLink page="contact" onFollow={() => onNavigate('contact')} className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10">
              Talk to Our Team
            </PageLink>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/70">
            <a href={`tel:${COMPANY_INFO.usPhoneRaw}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Phone className="w-3.5 h-3.5" aria-hidden="true" /> US {COMPANY_INFO.usPhoneDisplay}
            </a>
            <a href={`tel:${COMPANY_INFO.indiaPhoneRaw}`} className="hover:text-white">India {COMPANY_INFO.indiaPhoneDisplay}</a>
            <EmailLink to={COMPANY_INFO.salesEmail} className="break-all hover:text-white">{COMPANY_INFO.salesEmail}</EmailLink>
          </div>
        </div>

        <div key={work.label} className="lg:col-span-7 flex flex-col sm:flex-row items-center sm:items-stretch">
          <Files title="You send" items={work.send} />
          <Link />
          <div className="flex shrink-0 flex-col items-center justify-center gap-2">
            <motion.span
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="cta-pulse flex h-20 w-20 items-center justify-center rounded-full bg-[#0B7A73]"
            >
              <work.icon className="w-8 h-8" aria-hidden="true" />
            </motion.span>
            <span className="text-center text-[11px] font-bold uppercase tracking-wider text-[#6FE3D8]">Our team</span>
          </div>
          <Link />
          <Files title="You receive" items={work.receive} done />
        </div>
      </div>
    </div>
  );
};
