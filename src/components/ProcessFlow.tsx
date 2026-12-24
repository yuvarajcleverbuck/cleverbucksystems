import React from 'react';
import { ClipboardList, PackageCheck, SlidersHorizontal, Workflow } from 'lucide-react';
import { HOW_WE_WORK_STEPS } from '../data/companyData';
import { StaggerGrid, StaggerItem } from './MotionPrimitives';

const ICONS = [ClipboardList, SlidersHorizontal, Workflow, PackageCheck];

/** The four stages joined by a line that keeps moving from one to the next. */
export const ProcessFlow: React.FC = () => (
  <div className="relative">
    {/* down the left on phones, across the top on wide screens */}
    <div aria-hidden="true" className="flow-line-y absolute left-7 top-7 bottom-7 w-0.5 lg:hidden" />
    <div aria-hidden="true" className="flow-line-x absolute left-[12.5%] right-[12.5%] top-7 h-0.5 hidden lg:block" />
    <StaggerGrid className="relative grid grid-cols-1 lg:grid-cols-4 gap-6" staggerDelay={0.12}>
      {HOW_WE_WORK_STEPS.map((step, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <StaggerItem key={step.stepNumber} className="flex lg:flex-col items-start lg:items-center gap-4 lg:text-center">
            <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0F2C36] text-[#6FE3D8] shadow-md">
              <Icon className="w-6 h-6" aria-hidden="true" />
              <span className="absolute -top-2 -right-2 rounded-full bg-[#0B7A73] px-1.5 py-0.5 text-[10px] font-bold text-white">{step.stepNumber}</span>
            </span>
            <div>
              <h3 className="text-base font-bold text-[#0F2C36] leading-snug">{step.title}</h3>
              <p className="mt-2 text-xs text-[#667487] leading-relaxed">{step.description}</p>
            </div>
          </StaggerItem>
        );
      })}
    </StaggerGrid>
  </div>
);
