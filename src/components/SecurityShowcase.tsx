import React from 'react';
import { Cctv, ClipboardCheck, GraduationCap, KeyRound, Lock, Server } from 'lucide-react';
import { DATA_SECURITY_CONTROLS } from '../data/companyData';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';

// Same order as DATA_SECURITY_CONTROLS
const ICONS = [Lock, Server, KeyRound, GraduationCap, Cctv, ClipboardCheck];
const WORKFLOW = ['Encrypted intake', 'Access limited to assigned staff', 'Supervisor quality review', 'Delivery to your team'];

/** How client information is handled: the path it takes, then each safeguard. */
export const SecurityShowcase: React.FC = () => (
  <div className="space-y-8">
    <ol className="grid grid-cols-1 sm:grid-cols-4 gap-3" aria-label="How your information moves">
      {WORKFLOW.map((step, i) => (
        <li key={step} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs font-semibold text-white">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0B7A73]">{i + 1}</span>
          {step}
        </li>
      ))}
    </ol>
    <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {DATA_SECURITY_CONTROLS.map((control, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <StaggerItem key={control.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors duration-200 hover:border-[#6FE3D8]/60">
            <Icon className="w-6 h-6 text-[#6FE3D8]" aria-hidden="true" />
            <h3 className="mt-3 text-sm font-bold text-white">{control.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-white/75">{control.description}</p>
          </StaggerItem>
        );
      })}
    </StaggerGrid>
  </div>
);
