import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { PageId } from '../types';
import { PageLink } from './PageLink';
import { focusFirstError } from './formMail';
import { EmailChoices } from './EmailChoices';
import { EmailDraft, composeBody, mailtoUrl } from './emailFallback';
import { sendForm } from './sendForm';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactForm: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Healthcare RCM & Medical Billing');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [draft, setDraft] = useState<EmailDraft | null>(null); // set only when the server could not take the message
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [trap, setTrap] = useState(''); // hidden field that real visitors leave empty
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!fullName.trim()) errs.fullName = 'Please enter your name.';
    if (!workEmail.trim()) {
      errs.workEmail = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      errs.workEmail = 'Please enter a valid email format.';
    }
    if (!message.trim() || message.length < 10) {
      errs.message = 'Please provide at least 10 characters in your inquiry message.';
    }
    setErrors(errs);
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const errs = validate();
    if (Object.keys(errs).length) {
      focusFirstError([['fullName', 'contact-name'], ['workEmail', 'contact-email'], ['message', 'contact-msg']], errs);
      return;
    }
    setSendError('');
    setSending(true);
    const result = await sendForm('/api/contact', { name: fullName, email: workEmail, phone, topic: inquiryType, message, website: trap });
    setSending(false);
    if (result.ok) {
      setSent(true);
      return;
    }
    if (result.reason === 'too_many') {
      setSendError(`You have sent a few messages already. Please wait a few minutes, or call us on ${COMPANY_INFO.usPhoneDisplay}.`);
      return;
    }
    // The server could not take it: offer another way to send it
    setDraft({
      to: COMPANY_INFO.salesEmail,
      subject: `Website inquiry: ${inquiryType}`,
      body: composeBody([['Name', fullName], ['Email', workEmail], ['Phone', phone], ['Department', inquiryType], ['Message', message]]),
    });
  };

  if (sent) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4 shadow-sm" role="status">
        <div className="w-12 h-12 bg-[#E6F4F3] text-[#0B7A73] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-bold text-[#0F2C36]">Message sent</h3>
        <p className="text-sm text-[#263445] max-w-md mx-auto">
          Thank you, {fullName}. Our team has your message and will reply to <span className="font-semibold text-[#0F2C36]">{workEmail}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setMessage('');
          }}
          className="text-xs font-semibold text-[#0B7A73] hover:underline py-2 px-3"
        >
          Send another message
        </button>
      </div>
    );
  }

  if (draft) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4 shadow-sm" role="status">
        <h3 className="text-xl font-bold text-[#0F2C36]">We couldn&apos;t send it from here</h3>
        <p className="text-sm text-[#263445] max-w-md mx-auto">
          Sorry, {fullName}. Your message wasn&apos;t sent. You can email it to{' '}
          <span className="font-semibold text-[#0F2C36]">{COMPANY_INFO.salesEmail}</span> instead, with everything already filled in.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={mailtoUrl(draft)} className="px-5 py-2.5 text-sm font-semibold text-[#0F2C36] border border-[#CBD5E1] hover:bg-[#F8FAFC] rounded-lg">
            Open my email app
          </a>
          <button type="button" onClick={() => setDraft(null)} className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg">
            Try sending again
          </button>
        </div>
        <div className="flex justify-center">
          <EmailChoices draft={draft} copyWhat="message" />
        </div>
        <p className="text-xs text-[#667487]">Or call {COMPANY_INFO.usPhoneDisplay}.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm"
      noValidate
    >
      <div>
        <h2 className="text-lg font-bold text-[#0F2C36]">Tell Us What You Need.</h2>
        <p className="text-xs text-[#667487] mt-0.5">
          Questions about medical billing, coding capacity, title search turnaround, or rebar deliverables? Fields marked <span className="text-rose-500">*</span> are required.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#263445] mb-1">
            Your Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-name"
            aria-required="true"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Jennifer Hayes"
            className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
              errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
            }`}
          />
          {errors.fullName && (
            <p id="contact-name-error" className="text-xs text-rose-600 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-[#263445] mb-1">
            Work Email <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-email"
            aria-required="true"
            aria-invalid={!!errors.workEmail}
            aria-describedby={errors.workEmail ? 'contact-email-error' : undefined}
            type="email"
            autoComplete="email"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="name@organization.com"
            className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
              errors.workEmail ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
            }`}
          />
          {errors.workEmail && (
            <p id="contact-email-error" className="text-xs text-rose-600 mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.workEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#263445] mb-1">
            Phone Number <span className="text-[#667487] font-normal">(optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (888) 000-0000"
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#CBD5E1] bg-white focus:border-[#0B7A73]"
          />
        </div>

        <div>
          <label htmlFor="contact-inquiryType" className="block text-xs font-semibold text-[#263445] mb-1">
            Inquiry Department
          </label>
          <select
            id="contact-inquiryType"
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="w-full px-3.5 py-2 text-sm rounded-lg border border-[#CBD5E1] bg-white focus:border-[#0B7A73]"
          >
            <option value="Healthcare RCM & Medical Billing">Healthcare RCM &amp; Medical Billing</option>
            <option value="Medical Coding & Transcription">Medical Coding &amp; Transcription</option>
            <option value="Denial Management & Payer Support">Denial Management &amp; Payer Support</option>
            <option value="US Real Estate & Title Support">US Real Estate &amp; Title Support</option>
            <option value="Rebar Estimation & Detailing">Rebar Estimation &amp; Detailing</option>
            <option value="General & Security Inquiries">General &amp; Security Inquiries</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#263445] mb-1">
          Message / Inquiries <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="contact-msg"
            aria-required="true"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'contact-msg-error' : undefined}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your operational questions, monthly claim/order volume, or preferred meeting time."
          maxLength={4000}
          className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
            errors.message ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
          }`}
        />
        {errors.message && (
          <p id="contact-msg-error" className="text-xs text-rose-600 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.message}
          </p>
        )}
        <p className="mt-1 text-[11px] text-[#667487] text-right tabular-nums">{message.length} / 4000</p>
      </div>

      <input
        type="text"
        name="website"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <p className="text-[11px] text-[#667487] leading-relaxed">
        We use your details only to reply to this inquiry. Please do not include patient information. See our{' '}
        <PageLink page="privacy-policy" onFollow={() => onNavigate('privacy-policy')} className="font-semibold text-[#0B7A73] underline">
          Privacy Policy
        </PageLink>
        .
      </p>

      {sendError && (
        <p role="alert" className="text-xs text-rose-600 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          {sendError}
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F2C36] hover:bg-[#163F4D] rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {sending ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>Sending...</span>
          </>
        ) : (
          <>
            <span>Send Message</span>
            <Send className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};
