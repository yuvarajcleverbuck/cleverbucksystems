import React, { useEffect, useState } from 'react';
import { getQuoteChoice, setQuoteChoice } from './quoteChoice';
import { ServiceCategory } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { PageId } from '../types';
import { PageLink } from './PageLink';
import { focusFirstError } from './formMail';
import { EmailChoices } from './EmailChoices';
import { EmailDraft, composeBody, mailtoUrl } from './emailFallback';
import { sendForm } from './sendForm';

const MAX_FILE_MB = 20; // most email providers stop at about 25 MB
const ALLOWED_FILE_TYPES = ['.pdf', '.dwg', '.dxf', '.zip', '.xlsx', '.doc', '.docx'];
import { UploadCloud, CheckCircle2, AlertCircle, FileText, X, ArrowRight, Info, Stethoscope, Building2 } from 'lucide-react';

interface QuoteFormProps {
  initialCategory?: ServiceCategory;
  onNavigate: (page: PageId) => void;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({ initialCategory = 'healthcare-rcm', onNavigate }) => {
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>(() => getQuoteChoice()?.category ?? initialCategory);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState(() => getQuoteChoice()?.projectType ?? '');
  // Used once: a later visit starts clean
  useEffect(() => setQuoteChoice(undefined), []);
  const [scopeDescription, setScopeDescription] = useState('');
  const [estimatedTimeline, setEstimatedTimeline] = useState('Standard Pilot (1-2 weeks)');
  const [attachedFile, setAttachedFile] = useState<{ name: string; size: string; file: File } | null>(null);
  const [fileError, setFileError] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [trap, setTrap] = useState(''); // hidden field that real visitors leave empty
  const [submittedData, setSubmittedData] = useState<{
    draft: EmailDraft;
    sent: boolean;
    details: {
      fullName: string;
      email: string;
      organization: string;
      category: string;
      projectType: string;
      timeline: string;
      fileName?: string;
    };
  } | null>(null);

  const healthcareServiceTypes = [
    'Full-Cycle Medical Billing & RCM',
    'Medical Coding (ICD-10-CM / CPT / HCPCS)',
    'Medical Transcription & EHR Documentation',
    'Denial Management & A/R Recovery',
    'Healthcare Payer Support (Paper-to-EDI / Repricing)',
    'Multi-Specialty Practice Support Team',
  ];

  const specializedServiceTypes = [
    'US Title Abstracting & Chain of Title Search',
    'Title Examination & Commitment Preparation',
    '24/7 Closing & Lender Title Support',
    'Rebar Quantity Take-offs (Excel / aSa / PlanSwift)',
    'Rebar 2D Shop Drawings & Bar Bending Schedules',
  ];

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!workEmail.trim()) {
      newErrors.workEmail = 'Please provide a valid work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail)) {
      newErrors.workEmail = 'Please enter a valid email address format.';
    }

    if (!projectType) {
      newErrors.projectType = 'Please select a service track.';
    }

    if (!scopeDescription.trim() || scopeDescription.length < 15) {
      newErrors.scopeDescription =
        'Please provide at least 15 characters describing monthly volume, EHR/PM software, county jurisdictions, or project scope.';
    }

    setErrors(newErrors);
    return newErrors;
  };

  const acceptFile = (file?: File) => {
    if (!file) return;
    const extension = `.${file.name.split('.').pop()?.toLowerCase() ?? ''}`;
    if (!ALLOWED_FILE_TYPES.includes(extension)) {
      setFileError(`We can't accept ${extension} files. Please use PDF, DWG, DXF, ZIP, Excel or Word.`);
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setFileError(`That file is ${(file.size / (1024 * 1024)).toFixed(0)} MB. The limit is ${MAX_FILE_MB} MB; a ZIP often helps.`);
      return;
    }
    setFileError('');
    setAttachedFile({ name: file.name, size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`, file });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    acceptFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    acceptFile(e.dataTransfer.files?.[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const errs = validate();
    if (Object.keys(errs).length) {
      focusFirstError(
        [['fullName', 'quote-fullName'], ['workEmail', 'quote-email'], ['projectType', 'quote-type'], ['scopeDescription', 'quote-scope']],
        errs,
      );
      return;
    }

    const category = serviceCategory === 'healthcare-rcm' ? 'Healthcare Revenue Cycle Management' : 'Real Estate Title & Rebar Support';
    const details = {
      fullName,
      email: workEmail,
      organization: organization || 'Direct Inquirer',
      category,
      projectType,
      timeline: estimatedTimeline,
      fileName: attachedFile?.name,
    };
    const draft: EmailDraft = {
      to: COMPANY_INFO.salesEmail,
      subject: `Quote request: ${projectType}`,
      body: composeBody([
        ['Name', fullName], ['Organization', organization], ['Email', workEmail], ['Phone', phone],
        ['Service', projectType], ['Timeline', estimatedTimeline], ['Scope', scopeDescription],
      ]),
    };

    const data = new FormData();
    data.set('name', fullName);
    data.set('organization', organization);
    data.set('email', workEmail);
    data.set('phone', phone);
    data.set('category', category);
    data.set('projectType', projectType);
    data.set('timeline', estimatedTimeline);
    data.set('scope', scopeDescription);
    data.set('website', trap);
    if (attachedFile) data.set('file', attachedFile.file);

    setSendError('');
    setSending(true);
    const result = await sendForm('/api/quote', data);
    setSending(false);

    if (result.ok) {
      setSubmittedData({ draft, sent: true, details });
      return;
    }
    if (result.reason === 'too_many') {
      setSendError(`You have sent a few requests already. Please wait a few minutes, or call us on ${COMPANY_INFO.usPhoneDisplay}.`);
      return;
    }
    if (result.reason === 'file_too_large') {
      setSendError(`That file is too large for us to receive (the limit is ${MAX_FILE_MB} MB). Please remove it.`);
      return;
    }
    setSubmittedData({ draft, sent: false, details });
  };

  const resetForm = () => {
    setSubmittedData(null);
    setFullName('');
    setOrganization('');
    setWorkEmail('');
    setPhone('');
    setProjectType('');
    setScopeDescription('');
    setAttachedFile(null);
    setFileError('');
    setErrors({});
  };

  return (
    <div className="w-full bg-white border border-[#E2E8F0] rounded-2xl shadow-sm overflow-hidden">

      {/* Category Segmented Switcher */}
      <div className="p-4 sm:p-6 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="text-xs font-semibold text-[#667487] uppercase tracking-wider mb-2">
          Step 1: Select Service Division
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Service Category">
          <button
            type="button"
            role="radio"
            aria-checked={serviceCategory === 'healthcare-rcm'}
            onClick={() => {
              setServiceCategory('healthcare-rcm');
              setProjectType('');
            }}
            className={`p-4 text-left rounded-xl border transition-all ${
              serviceCategory === 'healthcare-rcm'
                ? 'border-[#0B7A73] bg-[#E6F4F3] shadow-xs'
                : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-bold text-[#0F2C36]">
              <Stethoscope className="w-5 h-5 shrink-0 text-[#0B7A73]" aria-hidden="true" />
              Healthcare RCM Services
              {serviceCategory === 'healthcare-rcm' && <CheckCircle2 className="ml-auto w-4 h-4 text-[#0B7A73]" aria-hidden="true" />}
            </span>
            <span className="block text-xs text-[#667487] mt-1">
              Medical billing, ICD-10/CPT coding, transcription, denial management &amp; payer support.
            </span>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={serviceCategory === 'title-rebar'}
            onClick={() => {
              setServiceCategory('title-rebar');
              setProjectType('');
            }}
            className={`p-4 text-left rounded-xl border transition-all ${
              serviceCategory === 'title-rebar'
                ? 'border-[#0B7A73] bg-[#E6F4F3] shadow-xs'
                : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1]'
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-bold text-[#0F2C36]">
              <Building2 className="w-5 h-5 shrink-0 text-[#0B7A73]" aria-hidden="true" />
              Real Estate Title &amp; Rebar Services
              {serviceCategory === 'title-rebar' && <CheckCircle2 className="ml-auto w-4 h-4 text-[#0B7A73]" aria-hidden="true" />}
            </span>
            <span className="block text-xs text-[#667487] mt-1">
              US title abstracting &amp; examination, plus rebar take-offs, 2D shop drawings &amp; BBS.
            </span>
          </button>
        </div>
      </div>

      {submittedData ? (
        <div className="p-6 sm:p-10 space-y-6">
          <div className="flex items-start gap-4 p-5 bg-[#E6F4F3] border border-[#B5E0DC] rounded-xl text-[#0F2C36]">
            <CheckCircle2 className="w-6 h-6 text-[#0B7A73] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-lg text-[#0F2C36]">{submittedData.sent ? 'Request sent' : "We couldn't send it from here"}</h3>
              <p className="text-sm text-[#263445] mt-1">
                {submittedData.sent ? (
                  <>Thank you, {submittedData.details.fullName}. Our team has your request and will reply to <span className="font-semibold">{submittedData.details.email}</span>.</>
                ) : (
                  <>
                    Sorry, your request wasn&apos;t sent. You can email it to <span className="font-semibold">{COMPANY_INFO.salesEmail}</span> instead.
                    {submittedData.details.fileName && <> Please attach <strong>{submittedData.details.fileName}</strong> to that email.</>}
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC] space-y-3 text-sm">
            <h4 className="font-semibold text-[#0F2C36] border-b border-[#E2E8F0] pb-2 text-xs uppercase tracking-wider">
              Summary of Inquiry Package
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div>
                <span className="text-[#667487] block">Contact:</span>
                <span className="font-medium text-[#0F2C36]">
                  {submittedData.details.fullName} ({submittedData.details.email})
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Organization:</span>
                <span className="font-medium text-[#0F2C36]">
                  {submittedData.details.organization}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Service Division:</span>
                <span className="font-medium text-[#0F2C36]">
                  {submittedData.details.category}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Requested Track:</span>
                <span className="font-medium text-[#0F2C36]">
                  {submittedData.details.projectType}
                </span>
              </div>
              <div>
                <span className="text-[#667487] block">Onboarding Timeline:</span>
                <span className="font-medium text-[#0F2C36]">
                  {submittedData.details.timeline}
                </span>
              </div>
              {submittedData.details.fileName && (
                <div>
                  <span className="text-[#667487] block">Attached Document:</span>
                  <span className="font-medium text-[#0B7A73] flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {submittedData.details.fileName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {!submittedData.sent && (
            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-2">
              <p className="text-xs text-[#667487]">Send it another way:</p>
              <EmailChoices draft={submittedData.draft} copyWhat="message" />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {!submittedData.sent && (
              <>
                <a href={mailtoUrl(submittedData.draft)} className="py-2.5 px-5 text-sm font-semibold text-[#0F2C36] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] text-center">
                  Open my email app
                </a>
                <button type="button" onClick={() => setSubmittedData(null)} className="py-2.5 px-5 text-sm font-semibold text-white bg-[#0B7A73] rounded-lg hover:bg-[#08615B]">
                  Try sending again
                </button>
              </>
            )}
            <button
              type="button"
              onClick={resetForm}
              className="py-2.5 px-5 text-sm font-semibold text-[#0F2C36] bg-white border border-[#CBD5E1] rounded-lg hover:bg-[#F8FAFC] transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="relative overflow-hidden p-6 sm:p-8 space-y-6" noValidate>
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#0F2C36]">
              Step 2: Project Details &amp; Volume Requirements
            </h2>
            <p className="text-xs text-[#667487]">
              Provide your operational scope so our healthcare, title, or rebar leads can prepare an accurate proposal.
            </p>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-fullName" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="quote-fullName"
                aria-required="true"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Dr. Sarah Mitchell"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.fullName ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
                }`}
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
              {errors.fullName && (
                <p id="fullName-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-org" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Organization / Practice <span className="text-[#667487] font-normal">(optional)</span>
              </label>
              <input
                id="quote-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g., Regional Medical Associates / Title Agency"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#0B7A73] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="quote-email" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Work Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                id="quote-email"
                aria-required="true"
                type="email"
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="name@organization.com"
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.workEmail ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
                }`}
                aria-invalid={!!errors.workEmail}
                aria-describedby={errors.workEmail ? 'email-error' : undefined}
              />
              {errors.workEmail && (
                <p id="email-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.workEmail}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Phone Number <span className="text-[#667487] font-normal">(optional)</span>
              </label>
              <input
                id="quote-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (888) 000-0000"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#0B7A73] transition-colors"
              />
            </div>
          </div>

          {/* Project Typology Select */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-type" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Service Track <span className="text-rose-500">*</span>
              </label>
              <select
                id="quote-type"
                aria-required="true"
                aria-invalid={!!errors.projectType}
                aria-describedby={errors.projectType ? 'type-error' : undefined}
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                  errors.projectType ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
                }`}
              >
                <option value="">-- Choose Service Track --</option>
                {serviceCategory === 'healthcare-rcm'
                  ? healthcareServiceTypes.map((t, idx) => (
                      <option key={idx} value={t}>
                        {t}
                      </option>
                    ))
                  : specializedServiceTypes.map((t, idx) => (
                      <option key={idx} value={t}>
                        {t}
                      </option>
                    ))}
              </select>
              {errors.projectType && (
                <p id="type-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.projectType}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="quote-timeline" className="block text-xs font-semibold text-[#263445] mb-1.5">
                Target Onboarding / Turnaround
              </label>
              <select
                id="quote-timeline"
                value={estimatedTimeline}
                onChange={(e) => setEstimatedTimeline(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#CBD5E1] bg-white text-[#263445] focus:border-[#0B7A73] transition-colors"
              >
                <option value="Immediate Launch (Within 5 business days)">Immediate Launch (Within 5 business days)</option>
                <option value="Standard Pilot (1-2 weeks)">Standard Pilot (1-2 weeks)</option>
                <option value="Single Project / Backlog Cleanup">Single Project / Backlog Cleanup</option>
                <option value="Dedicated Full-Time Equivalent (FTE) Team">Dedicated Full-Time Equivalent (FTE) Team</option>
              </select>
            </div>
          </div>

          {/* Project Description */}
          <div>
            <label htmlFor="quote-scope" className="block text-xs font-semibold text-[#263445] mb-1.5">
              Scope, Volume &amp; System Requirements <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="quote-scope"
                aria-required="true"
              rows={4}
              value={scopeDescription}
              onChange={(e) => setScopeDescription(e.target.value)}
              placeholder={
                serviceCategory === 'healthcare-rcm'
                  ? 'Describe your medical specialty, monthly claim or transcription volume, current EHR/Practice Management platform, and priority goals (A/R reduction, coding backlog, denial appeals).'
                  : 'Specify US states/counties and search depth for title orders, or provide structural project square footage, drawing formats, and rebar deliverables (take-offs, 2D shop drawings, BBS).'
              }
              className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#263445] transition-colors ${
                errors.scopeDescription ? 'border-rose-500 bg-rose-50/20' : 'border-[#CBD5E1] focus:border-[#0B7A73]'
              }`}
              aria-invalid={!!errors.scopeDescription}
              aria-describedby={errors.scopeDescription ? 'scope-error' : undefined}
              maxLength={5000}
            />
            <p className="mt-1 text-[11px] text-[#667487] text-right tabular-nums">{scopeDescription.length} / 5000 · at least 15 characters</p>
            {errors.scopeDescription && (
              <p id="scope-error" className="mt-1 text-xs text-rose-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.scopeDescription}
              </p>
            )}
          </div>

          {/* File Upload Zone */}
          <div>
            <label className="block text-xs font-semibold text-[#263445] mb-1.5">
              Attach Non-PHI Specification Sheet / Sample Order / Drawings <span className="text-[#667487] font-normal">(optional, up to 20 MB)</span>
            </label>

            {attachedFile ? (
              <div className="flex items-center justify-between p-3.5 bg-[#E6F4F3] border border-[#B5E0DC] rounded-lg">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <FileText className="w-5 h-5 text-[#0B7A73] shrink-0" />
                  <div className="truncate">
                    <span className="text-xs font-semibold text-[#0F2C36] block truncate">
                      {attachedFile.name}
                    </span>
                    <span className="text-[11px] text-[#667487] block">
                      {attachedFile.size} · Will be sent with your request
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  className="p-1 text-[#667487] hover:text-rose-600 focus:outline-none transition-colors"
                  aria-label="Remove attached document"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-2 border-dashed border-[#CBD5E1] hover:border-[#0B7A73] rounded-xl p-6 text-center cursor-pointer bg-[#F8FAFC] hover:bg-[#F1F5F9] transition-colors"
              >
                <input
                  type="file"
                  id="file-upload-input"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept={ALLOWED_FILE_TYPES.join(',')}
                />
                <label htmlFor="file-upload-input" className="cursor-pointer block">
                  <UploadCloud className="w-8 h-8 text-[#0B7A73] mx-auto mb-2" />
                  <span className="text-sm font-semibold text-[#0F2C36] block">
                    Click to select files or drag and drop
                  </span>
                  <span className="text-xs text-[#667487] mt-1 block">
                    Supported formats: PDF specifications, AutoCAD DWG/DXF, ZIP, Excel, or Word documents.
                  </span>
                </label>
              </div>
            )}
          </div>

          {fileError && (
            <p role="alert" className="text-xs text-rose-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {fileError}
            </p>
          )}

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

          <div className="p-3 bg-[#F1F5F9] rounded-lg text-xs text-[#667487] flex items-center gap-2">
            <Info className="w-4 h-4 text-[#0B7A73] shrink-0" />
            <span>
              Do not upload unencrypted Protected Health Information (PHI) via web intake. Call {COMPANY_INFO.usPhoneDisplay} to establish an encrypted SFTP / VPN channel. See our{' '}
              <PageLink page="privacy-policy" onFollow={() => onNavigate('privacy-policy')} className="font-semibold text-[#0B7A73] underline">
                Privacy Policy
              </PageLink>
              .
            </span>
          </div>

          <div className="space-y-3">
      {sendError && (
        <p role="alert" className="text-xs text-rose-600 flex items-start gap-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          {sendError}
        </p>
      )}
            <button
              type="submit"
              disabled={sending}
              className="w-full py-3.5 px-6 font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-75"
            >
              {sending ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>Submit Quote Request</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}

    </div>
  );
};
