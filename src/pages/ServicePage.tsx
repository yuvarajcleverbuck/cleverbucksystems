import React from 'react';
import { PageId } from '../types';
import { SERVICES_DATA, IMAGES } from '../data/companyData';
import { ServiceVisual } from '../components/ServiceVisual';
import { FallbackImage } from '../components/FallbackImage';
import { ProcessFlow } from '../components/ProcessFlow';
import { SecurityShowcase } from '../components/SecurityShowcase';
import { Breadcrumbs } from '../components/Breadcrumbs';
import {
  FileText,
  Layers,
  ArrowRight,
  ShieldCheck,
  FileCheck2,
  Lock,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageLink } from '../components/PageLink';
import { SectionReveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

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
        <PageLink
          page="home"
          onFollow={() => onNavigate('home')}
          className="mt-4 text-sm text-[#0B7A73] underline"
        >
          Return to Home
        </PageLink>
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
        <div className="mt-2 mb-12">
          <PageHero
            key={service.id}
            eyebrow={service.title}
            title={service.headline}
            text={service.summary}
            aside={
              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-4/3">
                <FallbackImage src={service.heroImage} alt={service.title} loading="eager" className="drift w-full h-full object-cover" />
              </div>
            }
          >
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <PageLink
                page="quote"
                onFollow={() => onNavigate('quote')}
                className="px-5 py-3 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors flex items-center gap-2 group shadow-sm"
              >
                <span>Request a Quote for this Service</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </PageLink>
              <PageLink
                page="contact"
                onFollow={() => onNavigate('contact')}
                className="px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 bg-white/5 border border-white/20 rounded-lg transition-colors"
              >
                Inquire Directly
              </PageLink>
            </div>
          </PageHero>
        </div>

        <ServiceVisual key={service.id} serviceId={service.id} />

        {service.highlights && (
          <StaggerGrid className="mb-16 grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.highlights.map((item) => (
              <StaggerItem key={item.name} className="h-full">
                <article className="h-full rounded-2xl border border-t-4 border-[#E2E8F0] border-t-[#0B7A73] bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B7A73]">{item.name}</p>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-[#0F2C36] text-balance">{item.headline}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#667487]">{item.text}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}

        {/* Overview Section */}
        <div className="border-t border-[#E2E8F0] pt-12 mb-16">
          <div className="max-w-3xl space-y-4">
            <h2 className="text-2xl font-bold text-[#0F2C36]">How We Approach the Work</h2>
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
            <h2 className="text-2xl font-bold text-[#0F2C36]">What You Receive</h2>
            <p className="text-sm text-[#667487] mt-1">
              What your clinical, billing, title, or engineering teams receive throughout our engagement.
            </p>
          </div>

          <StaggerGrid key={service.id} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.deliverables.map((deliv, idx) => (
              <StaggerItem
                key={idx}
                className="p-6 rounded-2xl border border-[#E2E8F0] border-t-4 border-t-[#0B7A73] bg-white shadow-xs transition-shadow hover:shadow-lg flex flex-col justify-between"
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
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Core capabilities */}
        <SectionReveal className="mb-16">
          <h2 className="mb-6 text-2xl font-bold text-[#0F2C36]">What We Bring to the Work</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.capabilities.map((cap) => (
              <li key={cap} className="flex items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6F4F3] text-[#0B7A73]">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-sm leading-relaxed text-[#263445]">{cap}</span>
              </li>
            ))}
          </ul>
        </SectionReveal>

        {service.id === 'rebar-services' && (
          <div className="mb-16 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[[IMAGES.commercialRebar, 'Column and slab reinforcement on a building site'], [IMAGES.civilRebar, 'Bridge deck reinforcement on a civil project']].map(([src, alt]) => (
              <div key={alt} className="aspect-[16/10] overflow-hidden rounded-2xl">
                <FallbackImage src={src} alt={alt} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        )}

        {/* What we need */}
        <SectionReveal className="mb-16">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-[#0F2C36]">
            <FileCheck2 className="w-6 h-6 text-[#0B7A73]" aria-hidden="true" /> What We Need to Get Started
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {service.inputRequirements.map((req, idx) => (
              <li key={req} className="flex items-start gap-3 rounded-2xl bg-white border border-[#E2E8F0] p-5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F2C36] text-xs font-bold text-white">{idx + 1}</span>
                <span className="text-sm leading-relaxed text-[#263445]">{req}</span>
              </li>
            ))}
          </ol>
        </SectionReveal>

        {/* Process */}
        <SectionReveal className="mb-16">
          <h2 className="mb-8 text-2xl font-bold text-[#0F2C36]">From Clear Requirements to Confident Delivery.</h2>
          <ProcessFlow />
        </SectionReveal>

        {/* Data security */}
        <SectionReveal className="mb-16 rounded-3xl bg-[#0F2C36] p-6 sm:p-8">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold text-white">
            <Lock className="w-6 h-6 text-[#6FE3D8]" aria-hidden="true" /> Your Operations. Protected at Every Step.
          </h2>
          <SecurityShowcase />
        </SectionReveal>

        {/* Why It Matters Callout */}
        <div className="p-8 rounded-2xl bg-[#E6F4F3] border border-[#B5E0DC] mb-16">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#0B7A73] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#0F2C36]">
                Why It Matters
              </h2>
              <p className="text-sm text-[#263445] leading-relaxed">
                {service.whyItMatters}
              </p>
            </div>
          </div>
        </div>

        {/* Related services: the rest of the same division, or the other specialist division */}
        <div className="mb-16">
          <h2 className="mb-4 text-xl font-bold text-[#0F2C36]">Connected Services</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {Object.values(SERVICES_DATA)
              .filter((other) => other.category === service.category && other.id !== service.id)
              .map((other) => (
                <li key={other.id}>
                  <PageLink page={other.id} onFollow={() => onNavigate(other.id)} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 text-sm font-bold text-[#0F2C36] transition-colors hover:border-[#0B7A73]">
                    {other.shortTitle}
                    <ArrowRight className="w-4 h-4 shrink-0 text-[#0B7A73] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </PageLink>
                </li>
              ))}
          </ul>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#0F2C36] rounded-2xl p-8 sm:p-10 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-xl font-bold">Put a Dedicated Team on Your Workload.</h2>
            <p className="text-xs text-white/75">
              Share your volume requirements or request a pilot engagement with Cleverbuck Systems.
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
