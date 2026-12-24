import React from 'react';
import { PageId } from '../types';
import {
  COMPANY_INFO,
  IMAGES,
  HEALTHCARE_SERVICES_LIST,
  DATA_SECURITY_CONTROLS,
  INDUSTRIES,
  HOW_WE_WORK_STEPS,
  FAQ_ITEMS,
} from '../data/companyData';
import { FAQAccordion } from '../components/FAQAccordion';
import { HeroServiceCarousel } from '../components/HeroServiceCarousel';
import {
  ArrowRight,
  CheckCircle,
  Stethoscope,
  FileCheck2,
  Building2,
  ShieldCheck,
  Search,
  Layers,
  Lock,
  ArrowUpRight,
  FileSpreadsheet,
  Mic,
  ClipboardCheck,
  RefreshCw,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const healthcareIcons = [FileSpreadsheet, ClipboardCheck, Mic, RefreshCw];

  return (
    <div className="w-full">

      {/* 1. Hero Section */}
      <section className="relative bg-[#0F2C36] text-white overflow-hidden py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">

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
                <button
                  onClick={() => onNavigate('quote')}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors shadow-sm flex items-center gap-2 group whitespace-nowrap"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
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

            </div>

            {/* Right Focal Carrier / Dynamic Service Carousel */}
            <div className="lg:col-span-5">
              <HeroServiceCarousel onNavigate={onNavigate} />
            </div>

          </div>
        </div>
      </section>

      {/* 2. Services Overview (Two Prominent Pathways) */}
      <section id="services-overview" className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Core Practice Areas
            </div>
            <h2 className="text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">
              Focused Outsourcing Across Healthcare RCM &amp; Specialized US Support
            </h2>
            <p className="text-base text-[#667487] leading-relaxed">
              Cleverbuck Systems operates dedicated service teams with deep domain expertise, clear quality checkpoints, and zero cross-contamination between client environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Pathway 1: Healthcare RCM Services */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 hover:border-[#0B7A73] transition-all shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#E6F4F3] text-[#0B7A73] flex items-center justify-center mb-6 group-hover:bg-[#0B7A73] group-hover:text-white transition-colors">
                  <Stethoscope className="w-6 h-6" />
                </div>

                <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider mb-2">
                  Healthcare BPO &amp; RCM Solutions
                </div>

                <h3 className="text-2xl font-bold text-[#0F2C36] mb-3">
                  Healthcare Revenue Cycle Management
                </h3>

                <p className="text-sm text-[#667487] leading-relaxed mb-6">
                  Full-cycle billing, clinical coding, physician transcription, and payer operations designed for hospitals, clinics, and health plans seeking reduced A/R days and higher clean-claim rates.
                </p>

                <div className="space-y-3 pt-2 border-t border-[#F1F5F9] mb-8 text-sm text-[#263445]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                    <span><strong>Medical Billing &amp; RCM:</strong> Eligibility checks, charge entry, clean claims, and A/R follow-up.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                    <span><strong>Coding &amp; Transcription:</strong> ICD-10/CPT coding and proofread EHR clinical documentation.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                    <span><strong>Denial &amp; Payer Support:</strong> Root-cause appeals, paper-to-EDI conversion, and repricing.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                <span className="text-xs text-[#667487]">For: Hospitals, Clinics &amp; Payers</span>
                <button
                  onClick={() => onNavigate('medical-billing')}
                  className="text-sm font-semibold text-[#0B7A73] group-hover:text-[#08615B] flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore Healthcare RCM</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Pathway 2: Real Estate Title & Rebar Support */}
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 hover:border-[#0B7A73] transition-all shadow-xs flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#E6F4F3] text-[#0B7A73] flex items-center justify-center mb-6 group-hover:bg-[#0B7A73] group-hover:text-white transition-colors">
                  <FileCheck2 className="w-6 h-6" />
                </div>

                <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider mb-2">
                  Real Estate &amp; Construction Engineering
                </div>

                <h3 className="text-2xl font-bold text-[#0F2C36] mb-3">
                  US Title &amp; Rebar Support Services
                </h3>

                <p className="text-sm text-[#667487] leading-relaxed mb-6">
                  Round-the-clock title research and examination for US attorneys, lenders, and title companies, paired with precision rebar estimation and 2D shop detailing for construction contractors.
                </p>

                <div className="space-y-3 pt-2 border-t border-[#F1F5F9] mb-8 text-sm text-[#263445]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                    <span><strong>Title Abstracting &amp; Exam:</strong> Chain of title, open mortgages, tax checks, and Schedule A/B prep.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                    <span><strong>Rebar Quantity Take-offs:</strong> Tonnage calculations in Excel, aSa estimation, and PlanSwift.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                    <span><strong>2D Detailing &amp; BBS:</strong> Constructible placing drawings and CRSI/ACI bar bending schedules.</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                <span className="text-xs text-[#667487]">For: Title Firms, Lenders &amp; Contractors</span>
                <button
                  onClick={() => onNavigate('title-services')}
                  className="text-sm font-semibold text-[#0B7A73] group-hover:text-[#08615B] flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore Title &amp; Rebar</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Healthcare RCM Capabilities Section */}
      <section className="py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
                Healthcare Solutions
              </div>
              <h2 className="text-3xl font-bold text-[#0F2C36] tracking-tight">
                Revenue Cycle &amp; Clinical Documentation Services
              </h2>
              <p className="text-sm text-[#667487] leading-relaxed">
                From patient registration and ICD-10 coding to denial recovery and payer claims adjudication, our healthcare specialists help reduce A/R days and stabilize collections.
              </p>
            </div>

            <button
              onClick={() => onNavigate('medical-billing')}
              className="text-sm font-semibold text-[#0B7A73] hover:text-[#08615B] flex items-center gap-1.5 shrink-0 self-start md:self-auto"
            >
              <span>View All Healthcare Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Healthcare Service Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {HEALTHCARE_SERVICES_LIST.map((item, idx) => {
              const IconComponent = healthcareIcons[idx % healthcareIcons.length];
              return (
                <div
                  key={item.id}
                  className="border border-[#E2E8F0] rounded-xl p-6 bg-[#F8FAFC] flex flex-col justify-between hover:border-[#0B7A73] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-white border border-[#E2E8F0] flex items-center justify-center text-[#0B7A73]">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#667487] tabular-nums">
                        {item.code}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#0F2C36] mb-2">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#667487] leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-xs font-semibold text-[#0B7A73] hover:underline flex items-center gap-1"
                  >
                    <span>Explore deliverables</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Payer & Provider Operational Highlights */}
          <div className="border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 bg-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-xl overflow-hidden border border-[#E2E8F0] aspect-4/3 bg-[#F8FAFC]">
                <img
                  src={IMAGES.healthcareRcm}
                  alt="Healthcare billing specialist reviewing RCM claims analytics and coding references"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
                Provider &amp; Payer Workflows
              </div>
              <h3 className="text-xl font-bold text-[#0F2C36]">
                Built for Clean Claims, Faster Reimbursements &amp; Payer Accuracy
              </h3>
              <p className="text-sm text-[#667487] leading-relaxed">
                Whether supporting physician groups with EHR billing or assisting healthcare payers with back-office claims BPM/KPM, our teams execute standardized verification checklists before submission or adjudication.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#263445]">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>Paper-to-EDI 837 claims conversion</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>Contract repricing &amp; overpayment audits</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>Rule-based auto-adjudication support</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#0B7A73] shrink-0 mt-0.5" />
                  <span>Mobile &amp; digital physician dictation intake</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Real Estate Title & Rebar Support Section */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Visual Media */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] shadow-md bg-white">
                <img
                  src={IMAGES.titleAbstract}
                  alt="US property title abstracting documents and recorded deeds"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <div className="p-5 border-t border-[#E2E8F0] bg-white text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#0F2C36] mb-1">
                    <ShieldCheck className="w-4 h-4 text-[#0B7A73]" />
                    <span>24/7 US Real Estate &amp; Engineering Desk</span>
                  </div>
                  <p className="text-[#667487] leading-relaxed">
                    Overnight county title abstracting and structural rebar detailing ready for your team at start of business.
                  </p>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">

              <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
                Specialized US Support Divisions
              </div>

              <h2 className="text-3xl font-bold text-[#0F2C36] tracking-tight text-balance">
                Real Estate Title Support &amp; Rebar Engineering Services
              </h2>

              <p className="text-sm text-[#667487] leading-relaxed">
                Alongside our healthcare practice, Cleverbuck Systems maintains dedicated teams serving US real estate attorneys, mortgage lenders, title companies, and construction rebar fabricators with accurate overnight turnaround.
              </p>

              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-white border border-[#E2E8F0]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Search className="w-4 h-4 text-[#0B7A73]" />
                    <h3 className="text-sm font-bold text-[#0F2C36]">
                      Real Estate &amp; Title Support Services
                    </h3>
                  </div>
                  <p className="text-xs text-[#667487] leading-relaxed">
                    Current owner, two-owner, and 40/60-year chain of title searches, mortgage and lien verification, tax status checks, title examination, and commitment preparation for US jurisdictions.
                  </p>
                  <button
                    onClick={() => onNavigate('title-services')}
                    className="mt-2.5 text-xs font-semibold text-[#0B7A73] hover:underline"
                  >
                    View Title Support Deliverables &rarr;
                  </button>
                </div>

                <div className="p-5 rounded-xl bg-white border border-[#E2E8F0]">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Layers className="w-4 h-4 text-[#0B7A73]" />
                    <h3 className="text-sm font-bold text-[#0F2C36]">
                      Rebar Estimation, Detailing &amp; Bar Bending Schedules
                    </h3>
                  </div>
                  <p className="text-xs text-[#667487] leading-relaxed">
                    Accurate reinforcement steel quantity take-offs (Excel, aSa, PlanSwift), clash-free 2D placing drawings, and CRSI/ACI-compliant bar bending schedules for concrete structures.
                  </p>
                  <button
                    onClick={() => onNavigate('rebar-services')}
                    className="mt-2.5 text-xs font-semibold text-[#0B7A73] hover:underline"
                  >
                    View Rebar Engineering Deliverables &rarr;
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('quote')}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#0F2C36] hover:bg-[#163F4D] rounded-lg transition-colors inline-flex items-center gap-2"
                >
                  <span>Request Title or Rebar Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. Industries and Client Types */}
      <section className="py-20 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">

          <div className="max-w-2xl mb-12 space-y-2">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Clients Served
            </div>
            <h2 className="text-3xl font-bold text-[#0F2C36] tracking-tight">
              Industries &amp; Organizations We Support
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              We serve healthcare organizations, payers, title agencies, and construction firms with dedicated workflows tailored to each sector&apos;s compliance and turnaround standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#0B7A73] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-4 h-4 text-[#0B7A73]" />
                    <h3 className="text-sm font-bold text-[#0F2C36]">{ind.name}</h3>
                  </div>
                  <p className="text-xs text-[#667487] leading-relaxed">
                    {ind.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. How We Work */}
      <section className="py-20 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">

          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
              Operating Methodology
            </div>
            <h2 className="text-3xl font-bold text-[#0F2C36] tracking-tight">
              How We Work
            </h2>
            <p className="text-sm text-[#667487] leading-relaxed">
              A transparent four-stage onboarding and delivery process designed for rapid deployment, data security, and reliable SLA execution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_WE_WORK_STEPS.map((step, idx) => (
              <div
                key={idx}
                className="bg-white border border-[#E2E8F0] rounded-xl p-6 relative flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="text-2xl font-mono font-bold text-[#0B7A73] mb-3 tabular-nums">
                    {step.stepNumber}.
                  </div>
                  <h3 className="text-base font-bold text-[#0F2C36] mb-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#667487] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Data Security & Infrastructure Standards */}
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

      {/* 8. FAQ Section */}
      <section className="py-20 bg-white">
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

      {/* 9. Contact CTA Banner */}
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
              <button
                onClick={() => onNavigate('quote')}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors whitespace-nowrap shadow-sm"
              >
                Request a Quote
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 text-sm font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
