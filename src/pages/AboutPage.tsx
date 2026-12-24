import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO, IMAGES, DATA_SECURITY_CONTROLS } from '../data/companyData';
import { FallbackImage } from '../components/FallbackImage';
import { GlobalPresence } from '../components/GlobalPresence';
import { PresenceMap } from '../components/PresenceMap';
import { motion } from 'motion/react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  ShieldCheck,
  ArrowRight,
  Users,
  Lock,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageLink } from '../components/PageLink';
import { SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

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
            eyebrow="About Cleverbuck Systems Pvt. Ltd."
            title="Disciplined People Behind Every Deliverable."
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
          <div className="lg:col-span-7 text-sm text-[#263445] leading-relaxed">
            {/* the story as four steps down one line */}
            <div className="relative space-y-7">
              <motion.div aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} className="absolute left-4 top-4 bottom-4 w-0.5 origin-top bg-[#0B7A73]/40" />
            <SectionReveal className="relative pl-12">
              <span aria-hidden="true" className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2C36] text-xs font-bold text-[#6FE3D8]">1</span>
              <h2 className="text-base font-bold text-[#0F2C36] leading-8">Our Mandate</h2>
              <p className="mt-1">
                <strong>Cleverbuck Systems Pvt. Ltd.</strong> was established with a clear operational mandate: deliver dependable offshore IT and business process outsourcing solutions while fostering an ethical, rewarding, and secure workplace for skilled specialists.
              </p>
            </SectionReveal>
            <SectionReveal className="relative pl-12">
              <span aria-hidden="true" className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2C36] text-xs font-bold text-[#6FE3D8]">2</span>
              <h2 className="text-base font-bold text-[#0F2C36] leading-8">Our People</h2>
              <p className="mt-1">
                Backed by a dedicated workforce of over 80 trained professionals at our Crosstown Square operations center in Salem, we serve clients across the United States and global markets with round-the-clock execution and strict quality assurance.
              </p>
            </SectionReveal>
            <SectionReveal className="relative pl-12">
              <span aria-hidden="true" className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2C36] text-xs font-bold text-[#6FE3D8]">3</span>
              <h2 className="text-base font-bold text-[#0F2C36] leading-8">Healthcare Practice</h2>
              <p className="mt-1">
                Our core practice centers on <strong>Healthcare Revenue Cycle Management (RCM)</strong>—supporting hospitals, physician groups, and healthcare payers with medical billing, ICD-10/CPT coding, physician transcription, denial management, and paper-to-EDI claims workflows.
              </p>
            </SectionReveal>
            <SectionReveal className="relative pl-12">
              <span aria-hidden="true" className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#0F2C36] text-xs font-bold text-[#6FE3D8]">4</span>
              <h2 className="text-base font-bold text-[#0F2C36] leading-8">Title &amp; Rebar Divisions</h2>
              <p className="mt-1">
                In parallel, our specialized divisions provide 24/7 <strong>Real Estate &amp; Title Support Services</strong> for US attorneys, mortgage lenders, and title companies, alongside <strong>Rebar Estimation &amp; Detailing Services</strong> for construction contractors and steel fabricators.
              </p>
            </SectionReveal>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-sm bg-white">
              <FallbackImage src={IMAGES.heroOperations} alt="Representative image of an outsourcing operations floor" className="w-full h-80 object-cover" />
              <div className="p-4 bg-[#F8FAFC] border-t border-[#E2E8F0] text-xs text-[#667487]">
                Representative image. Our operations center is at Crosstown Square, Salem, Tamil Nadu.
              </div>
            </div>
          </div>
        </div>

        {/* Operations Center & US Support Desk */}
        <SectionReveal className="mb-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Global Delivery Model</div>
            <h2 className="text-2xl font-bold text-[#0F2C36]">One Delivery Center. A Clear Line to Your Team.</h2>
            <p className="text-sm text-[#667487] leading-relaxed">{COMPANY_INFO.operatingHours}</p>
          </div>
          <PresenceMap />
          <GlobalPresence />
        </SectionReveal>

        {/* Security & Core Principles */}
        <div className="mb-16">
          <div className="max-w-2xl mb-8 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Six Pillars of Data Protection
            </div>
            <h2 className="text-2xl font-bold text-[#0F2C36]">
              Your Operations. Protected at Every Step.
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
            <h2 className="text-xl font-bold">Let’s Move Your Business Forward.</h2>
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
