import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Check, Mic, Pause, Play } from 'lucide-react';
import { PageId } from '../types';

// All names, codes and figures below are made-up examples, labelled "Illustrative" on screen.

const Appear: React.FC<{ show: boolean; children: React.ReactNode; className?: string }> = ({ show, children, className }) => (
  <motion.div initial={false} animate={{ opacity: show ? 1 : 0.12, y: show ? 0 : 8 }} transition={{ duration: 0.4 }} className={className}>
    {children}
  </motion.div>
);

const Sheet: React.FC<{ title: string; tag: string; children: React.ReactNode; alert?: boolean }> = ({ title, tag, children, alert }) => (
  <div className="w-full max-w-md rounded-2xl bg-white p-4 sm:p-5 text-[#0F2C36] shadow-2xl">
    <div className="mb-3 flex items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
      <span className="text-xs sm:text-sm font-bold">{title}</span>
      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${alert ? 'bg-rose-100 text-rose-700' : 'bg-[#E6F4F3] text-[#0B7A73]'}`}>{tag}</span>
    </div>
    {children}
  </div>
);

const Row: React.FC<{ show: boolean; label: string; value: string }> = ({ show, label, value }) => (
  <Appear show={show} className="flex items-center justify-between gap-3 py-1.5 text-xs">
    <span className="text-[#667487]">{label}</span>
    <span className="flex items-center gap-1.5 text-right font-semibold">
      {value}
      <Check className="w-3.5 h-3.5 shrink-0 text-[#0B7A73]" aria-hidden="true" />
    </span>
  </Appear>
);

const billing = (s: number) => (
  <Sheet title="Claim · Patient A" tag={['Checking', 'Coded', 'Submitted', 'Paid & posted'][s]}>
    <Row show={s >= 0} label="Eligibility" value="Coverage active" />
    <Row show={s >= 1} label="Charge capture" value="99213 · E11.9" />
    <Row show={s >= 2} label="Claim sent" value="EDI 837" />
    <Row show={s >= 3} label="Payment posted" value="ERA 835" />
    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E6F4F3]">
      <motion.div initial={false} animate={{ width: `${(s + 1) * 25}%` }} transition={{ duration: 0.6 }} className="h-full bg-[#0B7A73]" />
    </div>
  </Sheet>
);

const NOTE: [string, string, string][] = [
  ['type 2 diabetes without complications', 'ICD-10-CM E11.9', 'Seen for follow-up of '],
  ['essential hypertension', 'ICD-10-CM I10', ', with '],
  ['Established patient, low-complexity visit', 'CPT 99213', '. '],
];

const coding = (s: number) => (
  <Sheet title="Encounter note" tag={s >= 3 ? 'Ready for review' : 'Reading'}>
    <p className="text-sm leading-7">
      {NOTE.map(([phrase, , before], i) => (
        <React.Fragment key={phrase}>
          {before}
          <span className={`rounded px-1 py-0.5 transition-colors duration-500 ${s > i ? 'bg-[#6FE3D8]/50 font-semibold' : ''}`}>{phrase}</span>
        </React.Fragment>
      ))}
      .
    </p>
    <div className="mt-3 flex flex-wrap gap-2">
      {NOTE.map(([, code], i) => (
        <Appear key={code} show={s > i} className="rounded-lg bg-[#0F2C36] px-2.5 py-1.5 font-mono text-[11px] text-[#6FE3D8]">
          {code}
        </Appear>
      ))}
    </div>
  </Sheet>
);

const SOAP = [
  ['S', 'Patient reports two days of sore throat.'],
  ['O', 'Temperature 99.1 °F. Throat mildly red.'],
  ['A', 'Acute pharyngitis.'],
  ['P', 'Fluids, rest, follow up if not improved.'],
];

const transcription = (s: number, moving: boolean) => (
  <Sheet title="Physician dictation" tag={s >= 3 ? 'Ready for sign-off' : 'Transcribing'}>
    <div className="mb-3 flex h-12 items-center gap-[3px] rounded-xl bg-[#0F2C36] px-3" aria-hidden="true">
      <Mic className="mr-2 w-4 h-4 shrink-0 text-[#6FE3D8]" />
      {Array.from({ length: 36 }, (_, i) => (
        <span
          key={i}
          className={`flex-1 rounded-full bg-[#6FE3D8] ${moving && s < 3 ? 'wave-bar' : ''}`}
          style={{ height: `${25 + ((i * 37) % 60)}%`, animationDelay: `${(i % 9) * 0.09}s` }}
        />
      ))}
    </div>
    {SOAP.map(([key, line], i) => (
      <Appear key={key} show={s >= i} className="flex gap-2 py-1 text-xs">
        <span className="w-4 shrink-0 font-bold text-[#0B7A73]">{key}</span>
        <span>{line}</span>
      </Appear>
    ))}
  </Sheet>
);

const denial = (s: number) => (
  <Sheet title="Claim · Patient B" tag={['Denied', 'Cause found', 'Appeal ready', 'Resubmitted'][s]} alert={s === 0}>
    <Appear show className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-800">
      <span className="font-bold">CO-16</span> · Claim lacks information needed for adjudication
    </Appear>
    <div className="mt-2">
      <Row show={s >= 1} label="Root cause" value="Missing modifier" />
      <Row show={s >= 2} label="Appeal package" value="Notes + corrected claim" />
      <Row show={s >= 3} label="Payer" value="Received for review" />
    </div>
  </Sheet>
);

const CHAIN = [
  ['1998', 'Warranty Deed', 'Owner A to Owner B'],
  ['2009', 'Deed of Trust', 'Owner B to Lender'],
  ['2015', 'Release of Lien', 'Loan paid and released'],
  ['2021', 'Warranty Deed', 'Owner B to Owner C'],
];

const title = (s: number, moving: boolean) => (
  <Sheet title="Chain of title · Sample parcel" tag={s >= 3 ? 'Ready to examine' : 'Searching'}>
    <div className="relative overflow-hidden">
      {moving && s < 3 && <div aria-hidden="true" className="scan-line absolute inset-x-0 h-0.5 bg-[#0B7A73] shadow-[0_0_12px_2px_rgba(11,122,115,0.6)]" />}
      <ol className="ml-2 border-l-2 border-[#E6F4F3]">
        {CHAIN.map(([year, doc, parties], i) => (
          <li key={year} className="relative pl-4">
            <span aria-hidden="true" className={`absolute -left-[7px] top-3 h-3 w-3 rounded-full transition-colors duration-500 ${s >= i ? 'bg-[#0B7A73]' : 'bg-[#CBD5E1]'}`} />
            <Appear show={s >= i} className="py-1.5">
              <div className="text-xs font-bold">{year} · {doc}</div>
              <div className="text-[11px] text-[#667487]">{parties}</div>
            </Appear>
          </li>
        ))}
      </ol>
    </div>
  </Sheet>
);

const BARS = [
  ['B1', '#5', '4', "20'-0\"", '83'],
  ['B2', '#4', '2', "20'-0\"", '27'],
  ['S1', '#3', '21', "4'-6\"", '36'],
];

const draw = (show: boolean) => ({ initial: false as const, animate: { pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }, transition: { duration: 0.9 } });

const rebar = (s: number) => (
  <Sheet title="Beam detail and bar schedule" tag={s >= 3 ? 'For checking' : 'Drafting'}>
    <svg viewBox="0 0 320 90" className="w-full" role="img" aria-label="Sketch of a reinforced concrete beam">
      <motion.rect x="10" y="15" width="300" height="60" fill="none" stroke="#94A3B8" strokeWidth="2" {...draw(true)} />
      <motion.path d="M20 65H300" stroke="#0B7A73" strokeWidth="4" fill="none" {...draw(s >= 1)} />
      <motion.path d="M20 25H300" stroke="#163F4D" strokeWidth="3" fill="none" {...draw(s >= 1)} />
      <motion.path d={Array.from({ length: 21 }, (_, i) => `M${20 + i * 14} 20V70`).join('')} stroke="#3F938F" strokeWidth="1.5" fill="none" {...draw(s >= 2)} />
    </svg>
    <table className="mt-2 w-full text-left text-[11px]">
      <thead className="text-[#667487]">
        <tr>{['Mark', 'Bar', 'Qty', 'Length', 'lb'].map((h) => <th key={h} className="py-1 font-semibold">{h}</th>)}</tr>
      </thead>
      <motion.tbody initial={false} animate={{ opacity: s >= 3 ? 1 : 0.12 }} className="font-mono">
        {BARS.map((bar) => (
          <tr key={bar[0]} className="border-t border-[#E2E8F0]">
            {bar.map((cell, i) => <td key={i} className="py-1">{cell}</td>)}
          </tr>
        ))}
      </motion.tbody>
    </table>
  </Sheet>
);

const VISUALS: Partial<Record<PageId, { heading: string; steps: string[]; render: (step: number, moving: boolean) => React.ReactNode }>> = {
  'medical-billing': { heading: 'Follow a Claim From Check to Posting.', steps: ['Verify eligibility', 'Capture charges', 'Submit the claim', 'Post the payment'], render: billing },
  'medical-coding': { heading: 'Watch a Note Become Codes.', steps: ['Read the diagnosis', 'Capture each condition', 'Assign the visit level', 'Send for review'], render: coding },
  'medical-transcription': { heading: 'Hear It Once. Read It Clearly.', steps: ['Receive the dictation', 'Type the findings', 'Structure the note', 'Proofread for sign-off'], render: transcription },
  'denial-management': { heading: 'See a Denial Worked Through.', steps: ['Log the denial', 'Find the cause', 'Build the appeal', 'Resubmit and track'], render: denial },
  'title-services': { heading: 'Trace Ownership, Record by Record.', steps: ['Locate the deed', 'Find open loans', 'Confirm releases', 'Verify current owner'], render: title },
  'rebar-services': { heading: 'From Outline to Bar Schedule.', steps: ['Set out the member', 'Place main bars', 'Space the stirrups', 'Schedule the steel'], render: rebar },
};

/** A looping, clickable example of the work behind one service. */
export const ServiceVisual: React.FC<{ serviceId: PageId }> = ({ serviceId }) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const moving = inView && !paused && !reduced;

  // With motion turned off, show the finished example
  useEffect(() => setStep(reduced ? 3 : 0), [serviceId, reduced]);

  useEffect(() => {
    if (!moving) return;
    const timer = window.setTimeout(() => setStep((s) => (s + 1) % 4), step === 3 ? 3500 : 2000);
    return () => window.clearTimeout(timer);
  }, [moving, step]);

  const visual = VISUALS[serviceId];
  if (!visual) return null;

  return (
    <section ref={ref} aria-label={visual.heading} className="mb-16 grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-3xl bg-gradient-to-br from-[#0F2C36] to-[#163F4D] p-4 sm:p-8 text-white">
      <div className="lg:col-span-5 flex flex-col">
        <h2 className="text-2xl font-bold tracking-tight text-balance">{visual.heading}</h2>
        <ol className="mt-5 space-y-2">
          {visual.steps.map((name, i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={i === step ? 'step' : undefined}
                onClick={() => { setStep(i); setPaused(true); }}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                  i === step ? 'border-[#6FE3D8] bg-white/10' : 'border-white/10 text-white/70 hover:border-white/40'
                }`}
              >
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${i <= step ? 'bg-[#0B7A73] text-white' : 'bg-white/10'}`}>{i + 1}</span>
                {name}
              </button>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex items-center justify-between gap-3 text-xs text-white/60">
          <span>Illustrative example, not client data.</span>
          {!reduced && (
            <button type="button" onClick={() => setPaused((p) => !p)} className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-2.5 py-1.5 font-semibold text-white hover:bg-white/10">
              {paused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
              {paused ? 'Play' : 'Pause'}
            </button>
          )}
        </div>
      </div>
      <div className="lg:col-span-7 flex min-h-[19rem] items-center justify-center rounded-2xl bg-black/20 p-3 sm:p-6">{visual.render(step, moving)}</div>
    </section>
  );
};
