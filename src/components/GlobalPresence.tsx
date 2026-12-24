import React from 'react';
import { Headset, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { EmailLink } from './EmailLink';

/** The Salem operations center and the North America client desk, joined by a moving line. */
export const GlobalPresence: React.FC = () => (
  <div className="relative grid grid-cols-1 md:grid-cols-[1fr_6rem_1fr] items-stretch gap-4 md:gap-0">
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F2C36] text-[#6FE3D8]">
        <MapPin className="w-6 h-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold text-[#0F2C36]">{COMPANY_INFO.headquarters.label}</h3>
      <p className="mt-1 text-xs text-[#0B7A73] font-semibold">Salem, Tamil Nadu, India</p>
      <address className="mt-3 not-italic text-xs leading-relaxed text-[#667487]">
        {COMPANY_INFO.headquarters.company}<br />
        {COMPANY_INFO.headquarters.street}<br />
        {COMPANY_INFO.headquarters.cityStateZip}
      </address>
      <a href={`tel:${COMPANY_INFO.indiaPhoneRaw}`} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#0F2C36] hover:text-[#0B7A73]">
        <Phone className="w-4 h-4 text-[#0B7A73]" aria-hidden="true" /> {COMPANY_INFO.indiaPhoneDisplay}
      </a>
    </article>

    <div aria-hidden="true" className="relative flex items-center justify-center">
      <div className="flow-line-x hidden md:block w-full h-0.5" />
      <div className="flow-line-y md:hidden h-10 w-0.5" />
    </div>

    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E6F4F3] text-[#0B7A73]">
        <Headset className="w-6 h-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-bold text-[#0F2C36]">{COMPANY_INFO.usSupportDesk.label}</h3>
      <p className="mt-1 text-xs text-[#0B7A73] font-semibold">Client support desk</p>
      <p className="mt-3 text-xs leading-relaxed text-[#667487]">{COMPANY_INFO.usSupportDesk.coverage}</p>
      <div className="mt-3 flex flex-col items-start gap-1.5 text-sm font-semibold text-[#0F2C36]">
        <a href={`tel:${COMPANY_INFO.usPhoneRaw}`} className="inline-flex items-center gap-2 hover:text-[#0B7A73]">
          <Phone className="w-4 h-4 text-[#0B7A73]" aria-hidden="true" /> US Toll-Free: {COMPANY_INFO.usPhoneDisplay}
        </a>
        <EmailLink to={COMPANY_INFO.salesEmail} className="break-all hover:text-[#0B7A73]">{COMPANY_INFO.salesEmail}</EmailLink>
      </div>
    </article>
  </div>
);
