import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { EmailLink } from '../components/EmailLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { QuoteForm } from '../components/QuoteForm';
import { Phone, Mail, ShieldCheck, Clock, Stethoscope } from 'lucide-react';

interface QuotePageProps {
  onNavigate: (page: PageId) => void;
}

export const QuotePage: React.FC<QuotePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        <Breadcrumbs
          items={[{ label: 'Request a Quote' }]}
          onNavigate={onNavigate}
        />

        <div className="mt-4 mb-10 max-w-3xl space-y-3">
          <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
            Service Scoping &amp; Onboarding
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2C36] tracking-tight">
            Request a Service Quote
          </h1>
          <p className="text-base text-[#667487] leading-relaxed">
            Share your healthcare RCM volume, real estate title order specifications, or rebar drawing requirements. Our operations leads respond promptly with staffing options and turnaround schedules.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Main Interactive Form Column */}
          <div className="lg:col-span-8">
            <QuoteForm onNavigate={onNavigate} />
          </div>

          {/* Sidebar Guidelines & Direct Contact */}
          <div className="lg:col-span-4 space-y-6">

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-[#0F2C36] uppercase tracking-wider border-b border-[#F1F5F9] pb-3">
                Intake Guidelines
              </h3>

              <div className="space-y-3 text-xs text-[#263445] leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>
                    <strong>Prompt Response:</strong> Proposals and pilot schedules delivered within 24 business hours.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Stethoscope className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>
                    <strong>Healthcare RCM:</strong> Specify specialty, monthly claim or encounter volume, and EHR / PM platform.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>
                    <strong>Title &amp; Rebar:</strong> Provide target US counties and search depth, or structural drawing formats (PDF/DWG).
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#0F2C36] text-white rounded-xl p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider border-b border-white/10 pb-3">
                Direct Client Desk
              </h3>
              <p className="text-xs text-white/80 leading-relaxed">
                Prefer scheduling a live discovery call or requesting an NDA before transferring sample files?
              </p>

              <div className="space-y-2 text-xs text-white/90 tabular-nums">
                <a
                  href={`tel:${COMPANY_INFO.usPhoneRaw}`}
                  className="flex items-center gap-2 hover:text-[#6FE3D8] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6FE3D8]" />
                  <span>US Toll-Free: {COMPANY_INFO.usPhoneDisplay}</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.indiaPhoneRaw}`}
                  className="flex items-center gap-2 hover:text-[#6FE3D8] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6FE3D8]" />
                  <span>India: {COMPANY_INFO.indiaPhoneDisplay}</span>
                </a>
                <EmailLink
                  to={COMPANY_INFO.salesEmail}
                  className="flex items-center gap-2 hover:text-[#6FE3D8] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#6FE3D8]" />
                  <span>{COMPANY_INFO.salesEmail}</span>
                </EmailLink>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#667487] space-y-1">
              <span className="font-semibold text-[#0F2C36] block">Protected Data Handling</span>
              <p className="leading-relaxed">
                All project inquiries, clinical workflows, title orders, and drawings are handled under encrypted storage, access controls, and strict NDA compliance.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
