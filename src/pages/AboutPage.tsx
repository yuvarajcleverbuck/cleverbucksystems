import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO, IMAGES, DATA_SECURITY_CONTROLS } from '../data/companyData';
import { EmailLink } from '../components/EmailLink';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  ShieldCheck,
  Building,
  MapPin,
  Clock,
  ArrowRight,
  Users,
  Lock,
  Phone,
  Mail,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageLink } from '../components/PageLink';
import { StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Breadcrumb */}
        <Breadcrumbs
          items={[{ label: 'About Us' }]}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <div className="mt-2 mb-12">
          <PageHero
            eyebrow="Company Profile & Infrastructure"
            title="About Cleverbuck Systems Pvt. Ltd."
            text="An offshore IT outsourcing and BPO provider in Salem, Tamil Nadu, delivering specialized healthcare revenue cycle management, US real estate title support, and rebar engineering services."
          >
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[['80+', 'Trained professionals'], ['24/7', 'US time-zone support'], ['3', 'Service divisions']].map(([value, label]) => (
                <div key={label} className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
                  <dt className="text-2xl font-bold text-[#6FE3D8]">{value}</dt>
                  <dd className="text-xs text-white/75">{label}</dd>
                </div>
              ))}
            </dl>
          </PageHero>
        </div>

        {/* Two-Column Company Story & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-5 text-sm text-[#263445] leading-relaxed">
            <p>
              <strong>Cleverbuck Systems Pvt. Ltd.</strong> was established with a clear operational mandate: deliver dependable offshore IT and business process outsourcing solutions while fostering an ethical, rewarding, and secure workplace for skilled specialists.
            </p>
            <p>
              Backed by a dedicated workforce of over 80 trained professionals at our Crosstown Square operations center in Salem, we serve clients across the United States and global markets with round-the-clock execution and strict quality assurance.
            </p>
            <p>
              Our core practice centers on <strong>Healthcare Revenue Cycle Management (RCM)</strong>—supporting hospitals, physician groups, and healthcare payers with medical billing, ICD-10/CPT coding, physician transcription, denial management, and paper-to-EDI claims workflows.
            </p>
            <p>
              In parallel, our specialized divisions provide 24/7 <strong>Real Estate &amp; Title Support Services</strong> for US attorneys, mortgage lenders, and title companies, alongside <strong>Rebar Estimation &amp; Detailing Services</strong> for construction contractors and steel fabricators.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-white">
              <img
                src={IMAGES.heroOperations}
                alt="Cleverbuck Systems operations floor in Salem, Tamil Nadu"
                referrerPolicy="no-referrer"
                className="w-full h-80 object-cover"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="p-4 bg-[#F8FAFC] border-t border-[#E2E8F0] text-xs text-[#667487]">
                Crosstown Square Operations Center · Salem, Tamil Nadu, India.
              </div>
            </div>
          </div>
        </div>

        {/* Operations Center & US Support Desk */}
        <div className="border border-[#E2E8F0] rounded-2xl p-8 bg-white mb-16 shadow-xs">
          <div className="max-w-2xl mb-8 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Global Delivery Model
            </div>
            <h2 className="text-2xl font-bold text-[#0F2C36]">
              Operations Center &amp; North America Support Desk
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              Our 24/7 shift architecture pairs seamless US time-zone communication with high-capacity offshore execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Salem Delivery Center */}
            <div className="p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E6F4F3] text-[#0B7A73] flex items-center justify-center">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F2C36]">
                    {COMPANY_INFO.headquarters.label}
                  </h3>
                  <span className="text-xs text-[#667487]">Healthcare RCM, Title &amp; Rebar Facility</span>
                </div>
              </div>

              <p className="text-xs text-[#263445] leading-relaxed">
                Our secure operations campus in Salem houses dedicated teams for medical billing, clinical coding, transcription, US title research, and CAD rebar detailing.
              </p>

              <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5 text-xs text-[#667487]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>
                    <strong>{COMPANY_INFO.headquarters.company}</strong><br />
                    {COMPANY_INFO.headquarters.street}<br />
                    {COMPANY_INFO.headquarters.cityStateZip}
                  </span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Phone className="w-4 h-4 text-[#0B7A73]" />
                  <a href={`tel:${COMPANY_INFO.indiaPhoneRaw}`} className="hover:underline text-[#0F2C36] tabular-nums">
                    {COMPANY_INFO.indiaPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* US Support Desk */}
            <div className="p-6 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E6F4F3] text-[#0B7A73] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F2C36]">
                    {COMPANY_INFO.usSupportDesk.label}
                  </h3>
                  <span className="text-xs text-[#667487]">Client Liaison &amp; 24/7 Escalation</span>
                </div>
              </div>

              <p className="text-xs text-[#263445] leading-relaxed">
                Dedicated toll-free US client communications ensuring immediate responsiveness for medical practices, payer accounts, title officers, and engineering teams.
              </p>

              <div className="pt-2 border-t border-[#E2E8F0] space-y-1.5 text-xs text-[#667487]">
                <div className="flex items-center gap-2 pt-1">
                  <Phone className="w-4 h-4 text-[#0B7A73]" />
                  <a href={`tel:${COMPANY_INFO.usPhoneRaw}`} className="hover:underline text-[#0F2C36] tabular-nums font-medium">
                    US Toll-Free: {COMPANY_INFO.usPhoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0B7A73]" />
                  <EmailLink to={COMPANY_INFO.salesEmail} className="hover:underline text-[#0F2C36]">
                    {COMPANY_INFO.salesEmail}
                  </EmailLink>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Clock className="w-4 h-4 text-[#0B7A73]" />
                  <span>{COMPANY_INFO.operatingHours}</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Security & Core Principles */}
        <div className="mb-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Security &amp; Compliance
            </div>
            <h2 className="text-2xl font-bold text-[#0F2C36]">
              Six Pillars of Data Protection
            </h2>
          </div>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DATA_SECURITY_CONTROLS.map((ctrl, idx) => (
              <StaggerItem key={idx} className="p-6 rounded-2xl border border-[#E2E8F0] bg-white transition-all hover:border-[#0B7A73] hover:shadow-lg">
                <div className="w-10 h-10 rounded-lg bg-[#E6F4F3] text-[#0B7A73] flex items-center justify-center mb-4">
                  {idx % 3 === 0 ? (
                    <Lock className="w-5 h-5" />
                  ) : idx % 3 === 1 ? (
                    <ShieldCheck className="w-5 h-5" />
                  ) : (
                    <Users className="w-5 h-5" />
                  )}
                </div>
                <h3 className="text-base font-bold text-[#0F2C36] mb-2">
                  {ctrl.title}
                </h3>
                <p className="text-xs text-[#667487] leading-relaxed">
                  {ctrl.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* CTA */}
        <div className="bg-[#0F2C36] rounded-2xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-xl font-bold">Partner with Cleverbuck Systems</h3>
            <p className="text-xs text-white/75">
              Discuss your healthcare RCM, title support, or rebar detailing requirements with our leadership team.
            </p>
          </div>
          <PageLink
            page="quote"
            onFollow={() => onNavigate('quote')}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors whitespace-nowrap flex items-center gap-2"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </PageLink>
        </div>

      </div>
    </div>
  );
};
