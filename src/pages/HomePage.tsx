import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO, FAQ_ITEMS } from '../data/companyData';
import { FAQAccordion } from '../components/FAQAccordion';
import { HeroServiceCarousel } from '../components/HeroServiceCarousel';
import { DivisionCards } from '../components/DivisionCards';
import { IndustrySwitchboard } from '../components/IndustrySwitchboard';
import { ProcessFlow } from '../components/ProcessFlow';
import { SecurityShowcase } from '../components/SecurityShowcase';
import { PageLink } from '../components/PageLink';
import { HeroReveal, SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { ArrowRight, ClipboardCheck, Handshake, Target, Users, Workflow } from 'lucide-react';

const CAPABILITIES = [
  { icon: Target, title: 'Built Around Precision. Driven by Quality.', text: 'Careful work, checked by a supervisor before it reaches you.' },
  { icon: Workflow, title: 'Structured Processes. Consistent Delivery.', text: 'Clear steps from onboarding to reporting, followed on every engagement.' },
  { icon: Users, title: 'People, Processes and Technology Working Together.', text: 'Trained specialists working in the systems and tools your team uses.' },
  { icon: ClipboardCheck, title: 'Operational Excellence at Every Stage.', text: 'Attention to intake, execution, review and handover.' },
  { icon: Handshake, title: 'Dependable Support. Long-Term Partnerships.', text: 'A team that learns your requirements and stays with them.' },
];

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">

      {/* 1. Hero Section */}
      <section className="relative bg-[#0F2C36] text-white overflow-hidden py-12 sm:py-20 border-b border-white/10">
        <div aria-hidden="true" className="ambient absolute -inset-10 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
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
                Precision That Powers Better Business Operations.
              </h1>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl">
                Delivering specialized healthcare RCM, US real estate title support and structural engineering services through disciplined teams, secure workflows and dependable execution.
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

            </HeroReveal>

            {/* Right Focal Carrier / Dynamic Service Carousel */}
            <HeroReveal delay={0.15} className="lg:col-span-5">
              <HeroServiceCarousel onNavigate={onNavigate} />
            </HeroReveal>

          </div>
        </div>
      </section>

      {/* 2. Company introduction and how the teams operate */}
      <section className="py-16 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <SectionReveal className="lg:col-span-5 space-y-3">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Who We Are</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">Expertise That Moves Your Business Forward.</h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              From our Salem operations center, {COMPANY_INFO.name} delivers offshore IT and business process outsourcing to clients across the United States and global markets.
            </p>
            <PageLink page="about" onFollow={() => onNavigate('about')} className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B7A73] hover:text-[#08615B]">
              About the company <ArrowRight className="w-4 h-4" />
            </PageLink>
          </SectionReveal>
          <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAPABILITIES.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title} className="h-full sm:last:col-span-2">
                <div className="group flex h-full items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F3] text-[#0B7A73] transition-colors duration-300 group-hover:bg-[#0B7A73] group-hover:text-white">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span>
                    <h3 className="text-sm font-bold leading-snug text-[#0F2C36]">{title}</h3>
                    <span className="mt-1 block text-xs leading-relaxed text-[#667487]">{text}</span>
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. The three divisions */}
      <section id="services-overview" className="scroll-mt-28 py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-2xl mx-auto text-center mb-10 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Core Services</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">Three Specialized Divisions. One Standard of Excellence.</h2>
            <p className="text-sm text-[#667487] leading-relaxed">Healthcare revenue cycle, real estate title and rebar detailing, each handled by teams who know the work.</p>
          </SectionReveal>
          <DivisionCards onNavigate={onNavigate} />
        </div>
      </section>

      {/* 4. Industries */}
      <section className="py-16 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-2xl mx-auto text-center mb-10 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Industry Expertise</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">Deep Expertise. Practical Solutions. Measurable Progress.</h2>
            <p className="text-sm text-[#667487] leading-relaxed">Choose your organisation type to see how our work fits yours.</p>
          </SectionReveal>
          <IndustrySwitchboard onNavigate={onNavigate} />
        </div>
      </section>

      {/* 5. How We Work */}
      <section className="py-16 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-2xl mx-auto text-center mb-10 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">Process</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">From Clear Requirements to Confident Delivery.</h2>
          </SectionReveal>
          <ProcessFlow />
        </div>
      </section>

      {/* 6. Security and quality */}
      <section className="py-16 bg-[#0F2C36] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <SectionReveal className="max-w-2xl mb-8 space-y-2">
            <div className="text-xs font-semibold text-[#6FE3D8] uppercase tracking-wider">Security &amp; Quality</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Your Operations. Protected at Every Step.</h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Patient information, property records and drawings are handled under physical and digital safeguards at our Salem operations center.
            </p>
          </SectionReveal>
          <SecurityShowcase />
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-12 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Common Inquiries
            </div>
            <h2 className="text-3xl font-bold text-[#0F2C36] tracking-tight">
              Answers Before You Engage.
            </h2>
            <p className="text-sm text-[#667487]">
              Common questions about our healthcare RCM integrations, data security controls, title searches, and rebar deliverables.
            </p>
          </div>

          <FAQAccordion items={FAQ_ITEMS} defaultOpenFirst={true} />
        </div>
      </section>

      {/* 8. Contact CTA Banner */}
      <section className="py-16 bg-[#F5F7FA] border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="bg-[#0F2C36] rounded-2xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
            <div className="space-y-3 max-w-2xl text-center md:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Let’s Move Your Business Forward.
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
