import React from 'react';
import { PageId } from '../types';
import { PageLink } from './PageLink';
import { COMPANY_INFO } from '../data/companyData';
import { EmailLink } from './EmailLink';
import { Phone, Mail, MapPin, ShieldCheck, ArrowRight, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (page: PageId) => {
    onNavigate(page);
  };

  return (
    <footer className="bg-[#0F2C36] text-white border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">

          {/* Brand & Mission Statement (col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              <div className="bg-white rounded-xl px-3 py-2 shadow-sm shrink-0">
                <img
                  src="/assets/aistudio/cleverbuck-logo.png"
                  alt="Cleverbuck Systems logo"
                  referrerPolicy="no-referrer"
                  className="h-20 sm:h-24 w-auto object-contain"
                />
              </div>
              <div>
                <span className="block text-lg font-bold tracking-tight text-white leading-tight">
                  CLEVERBUCK SYSTEMS
                </span>
                <span className="block text-[11px] font-medium text-white/65 tracking-wider uppercase">
                  Cleverbuck Systems Pvt. Ltd.
                </span>
              </div>
            </div>

            <p className="text-sm text-white/75 leading-relaxed pr-4">
              Offshore IT outsourcing and BPO partner delivering healthcare revenue cycle management, medical billing, coding, transcription, US real estate title support, and rebar detailing services.
            </p>

            <div className="pt-2 flex flex-col space-y-2 text-sm text-white/80">
              <a
                href={`tel:${COMPANY_INFO.usPhoneRaw}`}
                className="flex items-center gap-2 hover:text-[#6FE3D8] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#6FE3D8]" />
                <span>US Toll-Free: {COMPANY_INFO.usPhoneDisplay}</span>
              </a>
              <a
                href={`tel:${COMPANY_INFO.indiaPhoneRaw}`}
                className="flex items-center gap-2 hover:text-[#6FE3D8] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#6FE3D8]" />
                <span>India Office: {COMPANY_INFO.indiaPhoneDisplay}</span>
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

          {/* Healthcare RCM Links (col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Healthcare RCM
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <PageLink
                  page="medical-billing"
                  onFollow={() => handleNavClick('medical-billing')}
                  className="hover:text-white transition-colors text-left"
                >
                  Medical Billing &amp; RCM
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="medical-coding"
                  onFollow={() => handleNavClick('medical-coding')}
                  className="hover:text-white transition-colors text-left"
                >
                  Medical Coding Services
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="medical-transcription"
                  onFollow={() => handleNavClick('medical-transcription')}
                  className="hover:text-white transition-colors text-left"
                >
                  Medical Transcription
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="denial-management"
                  onFollow={() => handleNavClick('denial-management')}
                  className="hover:text-white transition-colors text-left"
                >
                  Denial &amp; Payer Support
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="quote"
                  onFollow={() => handleNavClick('quote')}
                  className="text-[#6FE3D8] hover:text-white font-medium flex items-center gap-1.5 transition-colors pt-1"
                >
                  <span>Request RCM Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </PageLink>
              </li>
            </ul>
          </div>

          {/* Specialized Support & Company Links (col-span-2) */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Title &amp; Rebar
            </h2>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <PageLink
                  page="title-services"
                  onFollow={() => handleNavClick('title-services')}
                  className="hover:text-white transition-colors text-left"
                >
                  Real Estate &amp; Title
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="rebar-services"
                  onFollow={() => handleNavClick('rebar-services')}
                  className="hover:text-white transition-colors text-left"
                >
                  Rebar Services
                </PageLink>
              </li>
              <li className="pt-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-white/90 mb-2">
                  Company
                </h2>
              </li>
              <li>
                <PageLink
                  page="about"
                  onFollow={() => handleNavClick('about')}
                  className="hover:text-white transition-colors text-left"
                >
                  About Cleverbuck
                </PageLink>
              </li>
              <li>
                <PageLink
                  page="contact"
                  onFollow={() => handleNavClick('contact')}
                  className="hover:text-white transition-colors text-left"
                >
                  Contact &amp; Offices
                </PageLink>
              </li>
            </ul>
          </div>

          {/* Operating Hubs (col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
              Operations &amp; Support
            </h2>

            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <MapPin className="w-3.5 h-3.5 text-[#6FE3D8]" />
                <span>{COMPANY_INFO.headquarters.label}</span>
              </div>
              <p className="text-white/75 leading-relaxed pl-5">
                {COMPANY_INFO.headquarters.company}<br />
                {COMPANY_INFO.headquarters.street}<br />
                {COMPANY_INFO.headquarters.cityStateZip}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <Globe className="w-3.5 h-3.5 text-[#6FE3D8]" />
                <span>{COMPANY_INFO.usSupportDesk.label}</span>
              </div>
              <p className="text-white/75 leading-relaxed pl-5">
                Toll-Free: {COMPANY_INFO.usSupportDesk.phone}<br />
                {COMPANY_INFO.usSupportDesk.coverage}
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#6FE3D8]" />
            <span>&copy; {new Date().getFullYear()} Cleverbuck Systems Pvt. Ltd. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <PageLink
              page="privacy-policy"
              onFollow={() => handleNavClick('privacy-policy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </PageLink>
            <span className="text-white/20">·</span>
            <PageLink
              page="terms"
              onFollow={() => handleNavClick('terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </PageLink>
          </div>
        </div>

      </div>
    </footer>
  );
};
