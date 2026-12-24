import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { EmailLink } from '../components/EmailLink';
import { Breadcrumbs } from '../components/Breadcrumbs';

interface LegalPageProps {
  pageId: 'privacy-policy' | 'terms';
  onNavigate: (page: PageId) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ pageId, onNavigate }) => {
  const isPrivacy = pageId === 'privacy-policy';

  return (
    <div className="w-full py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">

        <Breadcrumbs
          items={[{ label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions' }]}
          onNavigate={onNavigate}
        />

        <div className="mt-4 mb-10 space-y-3">
          <div className="text-xs font-semibold text-[#0B7A73] uppercase tracking-wider">
            Legal &amp; Data Security Documentation
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F2C36] tracking-tight">
            {isPrivacy ? 'Privacy & Data Security Policy' : 'Terms & Conditions of Service'}
          </h1>
          <p className="text-xs text-[#667487]">
            Last Updated: January 2026 · {COMPANY_INFO.name}
          </p>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 shadow-xs space-y-8 text-sm text-[#263445] leading-relaxed">
          {isPrivacy ? (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">1. Information &amp; Records Handled</h2>
                <p>
                  Cleverbuck Systems Pvt. Ltd. (&quot;Cleverbuck Systems&quot;, &quot;we&quot;, &quot;us&quot;) processes client operational data strictly as authorized under written service agreements, Business Associate Agreements (BAAs), and Non-Disclosure Agreements (NDAs). This includes healthcare billing/coding encounters, clinical dictations, payer claims, US property title search records, and structural engineering drawings.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">2. Purpose-Bound Processing</h2>
                <p>
                  Client records, patient health data, real estate title abstracts, and engineering files accessed by Cleverbuck Systems are utilized exclusively to execute contracted services. We never sell, distribute, rent, or repurpose client information for any external or unauthorized use.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">3. Technical &amp; Physical Safeguards</h2>
                <p>
                  Our Salem operations facility enforces layered security controls: encrypted data transmission, centralized secured server storage without local workstation retention, role-based access restrictions, mandatory employee data security training, and continuous 24/7 CCTV surveillance.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">4. Confidentiality &amp; Compliance</h2>
                <p>
                  All staff sign binding confidentiality covenants prior to accessing client environments. Healthcare engagements operate inside client-controlled EHR, practice management, and clearinghouse systems via encrypted VPNs.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">5. Security &amp; Privacy Inquiries</h2>
                <p>
                  Questions regarding data protection, audit documentation, or file retention schedules may be directed to{' '}
                  <EmailLink to={COMPANY_INFO.salesEmail} className="text-[#0B7A73] font-medium hover:underline">
                    {COMPANY_INFO.salesEmail}
                  </EmailLink>{' '}
                  or our operations center at {COMPANY_INFO.headquarters.street}, {COMPANY_INFO.headquarters.cityStateZip}.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">1. Scope of Outsourcing Services</h2>
                <p>
                  These Terms and Conditions govern the delivery of healthcare revenue cycle management, medical billing, medical coding, medical transcription, denial management, payer support, US real estate title support, and rebar detailing services by Cleverbuck Systems Pvt. Ltd. Specific deliverables, SLAs, and pricing are defined in executed Master Service Agreements (MSAs) or Statements of Work (SOWs).
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">2. Healthcare RCM &amp; Documentation Scope</h2>
                <p>
                  Medical billing, coding, and transcription outputs are prepared based on clinical documentation and payer policies provided by the client organization. Attending physicians and healthcare providers retain final clinical responsibility for chart sign-offs, medical necessity determinations, and regulatory attestations.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">3. Real Estate Title &amp; Rebar Support Scope</h2>
                <p>
                  Title abstracting and examination reports compile recorded county and municipal public records and do not constitute an underwritten title insurance policy. Rebar quantity take-offs, 2D shop drawings, and bar bending schedules are prepared from client-supplied structural documents and must be reviewed by the Engineer of Record and contractor prior to fabrication.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">4. Service Level Adjustments &amp; Revisions</h2>
                <p>
                  Changes in encounter volumes, EHR migrations, payer policy updates, or structural addenda are coordinated transparently with client account managers to align staffing capacity and turnaround schedules.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#0F2C36]">5. Contact Information</h2>
                <p>
                  For contractual or administrative inquiries, contact{' '}
                  <EmailLink to={COMPANY_INFO.salesEmail} className="text-[#0B7A73] font-medium hover:underline">
                    {COMPANY_INFO.salesEmail}
                  </EmailLink>{' '}
                  or call {COMPANY_INFO.usPhoneDisplay} (US) / {COMPANY_INFO.indiaPhoneDisplay} (India).
                </p>
              </section>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
