import React from 'react';
import { PageId } from '../types';
import { SERVICES_DATA, DATA_SECURITY_CONTROLS } from '../data/companyData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  CheckCircle,
  FileText,
  Layers,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Lock,
} from 'lucide-react';

interface ServicePageProps {
  pageId: PageId;
  onNavigate: (page: PageId) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({ pageId, onNavigate }) => {
  const service = SERVICES_DATA[pageId];

  if (!service) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-bold text-[#0F2C36]">Service Not Found</h2>
        <button
          onClick={() => onNavigate('home')}
          className="mt-4 text-sm text-[#0B7A73] underline"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const categoryLabel =
    service.category === 'healthcare-rcm'
      ? 'Healthcare RCM Services'
      : 'Real Estate Title & Rebar';

  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Breadcrumb Navigation */}
        <Breadcrumbs
          items={[
            { label: categoryLabel },
            { label: service.shortTitle },
          ]}
          onNavigate={onNavigate}
        />

        {/* Hero Section of Service */}
        <div className="mt-4 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              {service.kicker}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2C36] tracking-tight text-balance">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#667487] leading-relaxed">
              {service.summary}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('quote')}
                className="px-5 py-3 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors flex items-center gap-2 group shadow-sm"
              >
                <span>Request a Quote for this Service</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-5 py-3 text-sm font-semibold text-[#0F2C36] hover:bg-[#E6F4F3] border border-[#CBD5E1] rounded-lg transition-colors"
              >
                Inquire Directly
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-white aspect-4/3">
              <img
                src={service.heroImage}
                alt={service.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                loading="eager"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
          </div>

        </div>

        {/* Overview Section */}
        <div className="border-t border-[#E2E8F0] pt-12 mb-16">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-bold text-[#0F2C36]">Service Overview</h2>
            {service.overview.map((para, idx) => (
              <p key={idx} className="text-sm text-[#263445] leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>

        {/* Deliverables Section */}
        <div className="mb-16">
          <div className="mb-8">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Output Specifications
            </div>
            <h2 className="text-2xl font-bold text-[#0F2C36]">Standard Deliverables</h2>
            <p className="text-sm text-[#667487] mt-1">
              What your clinical, billing, title, or engineering teams receive throughout our engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.deliverables.map((deliv, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl border border-[#E2E8F0] bg-white shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <FileText className="w-5 h-5 text-[#0B7A73]" />
                    <span className="text-[11px] font-mono font-medium text-[#0B7A73]">
                      {deliv.format}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0F2C36] mb-2">
                    {deliv.title}
                  </h3>
                  <p className="text-xs text-[#667487] leading-relaxed">
                    {deliv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Two-Column: Core Capabilities & Input Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">

          {/* Capabilities */}
          <div className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-white">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-[#0B7A73]" />
              <h3 className="text-lg font-bold text-[#0F2C36]">
                Core Scope &amp; Capabilities
              </h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#263445]">
              {service.capabilities.map((cap, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Input Requirements */}
          <div className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-[#F8FAFC]">
            <div className="flex items-center gap-2 mb-4">
              <FileCheck2 className="w-5 h-5 text-[#0B7A73]" />
              <h3 className="text-lg font-bold text-[#0F2C36]">
                What We Need to Get Started
              </h3>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#263445]">
              {service.inputRequirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-[#667487] shrink-0 mt-0.5" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Data Security Strip */}
        <div className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-white mb-16">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="w-5 h-5 text-[#0B7A73]" />
            <h3 className="text-lg font-bold text-[#0F2C36]">
              Cleverbuck Systems Data Security &amp; Governance
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DATA_SECURITY_CONTROLS.map((ctrl, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-xs font-bold text-[#0F2C36] block mb-1">
                  {ctrl.title}
                </span>
                <span className="text-[11px] text-[#667487] leading-normal block">
                  {ctrl.description}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Why It Matters Callout */}
        <div className="p-8 rounded-2xl bg-[#E6F4F3] border border-[#B5E0DC] mb-16">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#0B7A73] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[#0F2C36]">
                Operational Impact
              </h3>
              <p className="text-sm text-[#263445] leading-relaxed">
                {service.whyItMatters}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#0F2C36] rounded-2xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">Ready to Onboard a Dedicated Team?</h3>
            <p className="text-xs text-white/75">
              Share your volume requirements or request a pilot engagement with Cleverbuck Systems.
            </p>
          </div>
          <button
            onClick={() => onNavigate('quote')}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors whitespace-nowrap flex items-center gap-2"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
