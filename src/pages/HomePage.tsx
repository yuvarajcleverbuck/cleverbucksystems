import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO, IMAGES, DATA_SECURITY_CONTROLS, FAQ_ITEMS } from '../data/companyData';
import { FAQAccordion } from '../components/FAQAccordion';
import { HeroServiceCarousel } from '../components/HeroServiceCarousel';
import { ServiceTabs } from '../components/ServiceTabs';
import { IndustrySwitchboard } from '../components/IndustrySwitchboard';
import { ProcessFlow } from '../components/ProcessFlow';
import { PageLink } from '../components/PageLink';
import { HeroReveal, SectionReveal } from '../components/MotionPrimitives';
import { ArrowRight, Lock } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">

      {/* 1. Hero Section */}
      <section className="relative bg-[#0F2C36] text-white overflow-hidden py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Content Column */}
            <HeroReveal className="lg:col-span-7 space-y-6">

              {/* Unboxed Text Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#6FE3D8]">
                <span>Healthcare Revenue Cycle</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>US Real Estate &amp; Title</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>Rebar Detailing</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15] text-balance">
                Precision Outsourcing for Healthcare, Title &amp; Engineering Operations.
              </h1>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                Cleverbuck Systems Pvt. Ltd. is a dedicated offshore IT and BPO delivery partner supporting healthcare providers and payers with <strong>medical billing, coding, transcription, and denial management</strong>, alongside 24/7 <strong>US real estate title support and rebar detailing services</strong>.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <PageLink
                  page="quote"
                  onFollow={() => onNavigate('quote')}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors shadow-sm flex items-center gap-2 group whitespace-nowrap"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </PageLink>
                <a
                  href="#services-overview"
                  className="px-6 py-3.5 text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore Our Services
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6 text-xs text-white/70">
                <div>
                  <span className="block font-semibold text-white text-sm">80+ Domain Specialists</span>
                  <span className="text-white/60">Salem Operations Center</span>
                </div>
                <div>
                  <span className="block font-semibold text-white text-sm">24/7 US Support</span>
                  <span className="text-white/60">Toll-Free {COMPANY_INFO.usPhoneDisplay}</span>
                </div>
                <div>
                  <span className="block font-semibold text-white text-sm">Protected Infrastructure</span>
                  <span className="text-white/60">Encrypted &amp; CCTV Monitored</span>
                </div>
              </div>

            </HeroReveal>

            {/* Right Focal Carrier / Dynamic Service Carousel */}
            <HeroReveal delay={0.15} className="lg:col-span-5">
              <HeroServiceCarousel onNavigate={onNavigate} />
            </HeroReveal>

          </div>
        </div>
      </section>

      {/* 2. All three divisions in one place */}
      <section id="services-overview" className="scroll-mt-24 py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-2xl mx-auto text-center mb-10 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Core Practice Areas</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">Focused Outsourcing Across Healthcare RCM &amp; Specialized US Support</h2>
            <p className="text-sm text-[#667487] leading-relaxed">Cleverbuck Systems operates dedicated service teams with deep domain expertise, clear quality checkpoints, and zero cross-contamination between client environments.</p>
          </SectionReveal>
          <ServiceTabs onNavigate={onNavigate} />
        </div>
      </section>

      {/* 3. Industries */}
      <section className="py-16 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-2xl mx-auto text-center mb-10 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Clients Served</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">Industries &amp; Organizations We Support</h2>
            <p className="text-sm text-[#667487] leading-relaxed">We serve healthcare organizations, payers, title agencies, and construction firms with dedicated workflows tailored to each sector&apos;s compliance and turnaround standards.</p>
          </SectionReveal>
          <IndustrySwitchboard onNavigate={onNavigate} />
        </div>
      </section>

      {/* 4. How We Work */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-2xl mx-auto text-center mb-10 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Operating Methodology</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">How We Work</h2>
            <p className="text-sm text-[#667487] leading-relaxed">A transparent four-stage onboarding and delivery process designed for rapid deployment, data security, and reliable SLA execution.</p>
          </SectionReveal>
          <ProcessFlow />
        </div>
      </section>

      {/* 5. Data Security & Infrastructure Standards */}
      <section className="py-16 bg-[#0F2C36] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-[#6FE3D8] uppercase tracking-wider">
                Data Security &amp; Governance
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Enterprise Data Protection &amp; Quality Assurance
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Handling sensitive patient health information, real estate records, and proprietary structural drawings demands disciplined physical and digital safeguards across every shift at our Salem operations center.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs text-white/85">
                {DATA_SECURITY_CONTROLS.map((ctrl, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-white/5 border border-white/10 rounded-lg p-3.5">
                    <Lock className="w-4 h-4 text-[#6FE3D8] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white block mb-0.5">{ctrl.title}</span>
                      <span className="text-white/70 leading-relaxed">{ctrl.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#091E26] aspect-4/3">
                <img
                  src={IMAGES.dataSecurity}
                  alt="Cleverbuck Systems secured server room and access-controlled operations center"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-12 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Common Inquiries
            </div>
            <h2 className="text-3xl font-bold text-[#0F2C36] tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#667487]">
              Answers regarding our healthcare RCM integrations, data security controls, title searches, and rebar deliverables.
            </p>
          </div>

          <FAQAccordion items={FAQ_ITEMS} defaultOpenFirst={true} />
        </div>
      </section>

      {/* 7. Contact CTA Banner */}
      <section className="py-16 bg-[#F5F7FA] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="bg-[#0F2C36] rounded-2xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
            <div className="space-y-3 max-w-2xl text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Ready to Scale Your Operations Team?
              </h2>
              <p className="text-sm text-white/80 leading-relaxed">
                Request a tailored service proposal for medical billing and coding, schedule a pilot for US title research, or send structural drawings for rebar estimation.
              </p>
              <div className="pt-2 text-xs text-white/70 tabular-nums">
                US Toll-Free: <span className="text-white font-medium">{COMPANY_INFO.usPhoneDisplay}</span> · India: <span className="text-white font-medium">{COMPANY_INFO.indiaPhoneDisplay}</span> · <span className="text-white font-medium">{COMPANY_INFO.salesEmail}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <PageLink
                page="quote"
                onFollow={() => onNavigate('quote')}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                Request a Quote
              </PageLink>
              <PageLink
                page="contact"
                onFollow={() => onNavigate('contact')}
                className="px-6 py-3.5 text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
              >
                Contact Us
              </PageLink>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
