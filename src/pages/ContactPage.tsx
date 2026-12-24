import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { EmailLink } from '../components/EmailLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';
import { MapPin, Phone, Mail, Clock, Building2, Globe } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        <Breadcrumbs
          items={[{ label: 'Contact Us' }]}
          onNavigate={onNavigate}
        />

        <div className="mt-4 mb-10 max-w-3xl space-y-3">
          <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
            Offices &amp; Communication
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2C36] tracking-tight">
            Contact Cleverbuck Systems
          </h1>
          <p className="text-base text-[#667487] leading-relaxed">
            Connect with our healthcare revenue cycle leads, real estate title coordinators, or rebar detailing desk. Reach our US toll-free support line or Salem operations center directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Main Direct Message Form */}
          <div className="lg:col-span-7">
            <ContactForm onNavigate={onNavigate} />
          </div>

          {/* Office Directory & Coordinates */}
          <div className="lg:col-span-5 space-y-6">

            {/* Quick Contact Card */}
            <div className="bg-[#0F2C36] text-white rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
              <h3 className="text-base font-bold text-white uppercase tracking-wider border-b border-white/10 pb-3">
                Direct Communication
              </h3>

              <div className="space-y-4 text-sm text-white/90">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#6FE3D8] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-white/60 block">US Toll-Free</span>
                    <a
                      href={`tel:${COMPANY_INFO.usPhoneRaw}`}
                      className="font-medium hover:text-[#6FE3D8] transition-colors tabular-nums"
                    >
                      {COMPANY_INFO.usPhoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#6FE3D8] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-white/60 block">India Operations Direct</span>
                    <a
                      href={`tel:${COMPANY_INFO.indiaPhoneRaw}`}
                      className="font-medium hover:text-[#6FE3D8] transition-colors tabular-nums"
                    >
                      {COMPANY_INFO.indiaPhoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#6FE3D8] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-white/60 block">Email Inquiries</span>
                    <EmailLink
                      to={COMPANY_INFO.salesEmail}
                      className="font-medium hover:text-[#6FE3D8] transition-colors"
                    >
                      {COMPANY_INFO.salesEmail}
                    </EmailLink>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#6FE3D8] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-white/60 block">Operations Coverage</span>
                    <span className="text-xs text-white/80">{COMPANY_INFO.operatingHours}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Salem Operations Center */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-xs space-y-3">
              <div className="flex items-center gap-2.5 text-[#0F2C36] font-bold text-sm">
                <Building2 className="w-5 h-5 text-[#0B7A73]" />
                <span>{COMPANY_INFO.headquarters.label}</span>
              </div>
              <p className="text-xs text-[#263445] leading-relaxed pl-7">
                <strong>{COMPANY_INFO.headquarters.company}</strong><br />
                {COMPANY_INFO.headquarters.street}<br />
                {COMPANY_INFO.headquarters.cityStateZip}
              </p>
              <div className="pl-7 text-[11px] text-[#667487]">
                Primary BPO delivery campus for healthcare RCM, title support, and CAD detailing.
              </div>
            </div>

            {/* US Client Desk */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 shadow-xs space-y-3">
              <div className="flex items-center gap-2.5 text-[#0F2C36] font-bold text-sm">
                <Globe className="w-5 h-5 text-[#0B7A73]" />
                <span>{COMPANY_INFO.usSupportDesk.label}</span>
              </div>
              <p className="text-xs text-[#263445] leading-relaxed pl-7 tabular-nums">
                <strong>Toll-Free: {COMPANY_INFO.usSupportDesk.phone}</strong><br />
                {COMPANY_INFO.usSupportDesk.coverage}
              </p>
              <div className="pl-7 text-[11px] text-[#667487]">
                Dedicated coordination for US hospitals, billing groups, lenders, and title companies.
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
