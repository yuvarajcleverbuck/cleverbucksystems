import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Healthcare RCM & Medical Billing');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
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
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-8 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 bg-[#E6F4F3] text-[#0B7A73] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-bold text-[#0F2C36]">Inquiry Ready to Send</h3>
        <p className="text-sm text-[#263445] max-w-md mx-auto">
          Thank you, {fullName}. Click below to send your formatted inquiry directly to <span className="font-semibold text-[#0F2C36]">{COMPANY_INFO.salesEmail}</span>, or reach our US desk at {COMPANY_INFO.usPhoneDisplay}.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={`mailto:${COMPANY_INFO.salesEmail}?subject=${encodeURIComponent(`Website Inquiry: ${inquiryType}`)}&body=${encodeURIComponent(`Name: ${fullName}\nEmail: ${workEmail}\nPhone: ${phone || 'N/A'}\nDepartment: ${inquiryType}\n\nMessage:\n${message}`)}`}
            className="py-2.5 px-5 text-xs font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors"
          >
            Open Email to {COMPANY_INFO.salesEmail}
          </a>
          <button
            onClick={() => {
              setSubmitted(false);
              setMessage('');
            }}
            className="text-xs font-semibold text-[#0B7A73] hover:underline py-2 px-3"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm"
      noValidate
    >
      <div>
        <h3 className="text-lg font-bold text-[#0F2C36]">Send Direct Message</h3>
        <p className="text-xs text-[#667487] mt-0.5">
          Questions about medical billing, coding capacity, title search turnaround, or rebar deliverables?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-[#263445] mb-1">
            Your Name <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g., Jennifer Hayes"
            className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
              errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
            }`}
          />
          {errors.fullName && (
            <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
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
            type="email"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="name@organization.com"
            className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
              errors.workEmail ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
            }`}
          />
          {errors.workEmail && (
            <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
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
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your operational questions, monthly claim/order volume, or preferred meeting time."
          className={`w-full px-3.5 py-2 text-sm rounded-lg border bg-white ${
            errors.message ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
          }`}
        />
        {errors.message && (
          <p className="text-xs text-rose-600 mt-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0F2C36] hover:bg-[#163F4D] rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            <span>Preparing Message...</span>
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
