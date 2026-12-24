import { FAQItem, ServiceDetail } from '../types';
import heroOperationsImg from '../assets/images/hero_cleverbuck_operations_1796898068995.webp';
import healthcareRcmImg from '../assets/images/healthcare_rcm_billing_1796898070719.webp';
import medicalTranscriptionImg from '../assets/images/medical_transcription_coding_1796898070021.webp';
import dataSecurityImg from '../assets/images/data_security_operations_1796898071556.webp';
import titleAbstractImg from '../assets/images/property_title_abstract_1793254462094.webp';
import rebarDetailingImg from '../assets/images/rebar_shop_drawings_1793254460818.webp';
import commercialRebarImg from '../assets/images/commercial_building_rebar_1793254460550.webp';
import civilRebarImg from '../assets/images/civil_infrastructure_rebar_1793254461567.webp';
import heroRebarImg from '../assets/images/hero_rebar_engineering_1793254459275.webp';

export const COMPANY_INFO = {
  name: 'Cleverbuck Systems Pvt. Ltd.',
  shortName: 'Cleverbuck Systems',
  tagline: 'Precision Outsourcing Across Healthcare RCM, Title & Rebar Operations.',
  usPhoneDisplay: '(888) 524-3980',
  usPhoneRaw: '+18885243980',
  indiaPhoneDisplay: '+91 427 3500745',
  indiaPhoneRaw: '+914273500745',
  salesEmail: 'info@cleverbucksystems.com',
  website: 'https://cleverbucksystems.com',
  headquarters: {
    label: 'Global Delivery & Operations Center',
    company: 'Cleverbuck Systems Pvt. Ltd.',
    street: 'D.No. 151/7, Crosstown Square, Omalur Main Road',
    cityStateZip: 'Jagir Ammapalayam, Salem, Tamil Nadu 636302, India',
    country: 'India',
  },
  usSupportDesk: {
    label: 'North America Client Desk',
    company: 'US Operations & Client Support',
    phone: '(888) 524-3980',
    coverage: 'Dedicated 24/7 Support for US Healthcare, Title & Construction Teams',
  },
  operatingHours: '24/7 Operations Center · US & Global Time-Zone Alignment',
};

export const IMAGES = {
  heroOperations: heroOperationsImg,
  healthcareRcm: healthcareRcmImg,
  medicalTranscription: medicalTranscriptionImg,
  dataSecurity: dataSecurityImg,
  titleAbstract: titleAbstractImg,
  rebarDetailing: rebarDetailingImg,
  heroRebar: heroRebarImg,
  commercialRebar: commercialRebarImg,
  civilRebar: civilRebarImg,
};

export const SERVICES_DATA: Record<string, ServiceDetail> = {
  'medical-billing': {
    id: 'medical-billing',
    category: 'healthcare-rcm',
    title: 'Medical Billing & Revenue Cycle Management',
    shortTitle: 'Medical Billing & RCM',
    kicker: 'End-to-End Revenue Cycle Execution',
    headline: 'Every Claim. Carefully Managed.',
    summary:
      'From eligibility checks to payment posting, our billing teams work each step of the revenue cycle with care, so hospitals and practices can see where every claim stands.',
    heroImage: IMAGES.healthcareRcm,
    overview: [
      'Cleverbuck Systems manages every stage of the healthcare revenue cycle—from patient demographics and insurance eligibility verification through charge capture, clean claim submission, and payment posting.',
      'Our billing specialists work inside your existing practice management and EHR platforms, enforcing payer-specific edits before submission to reduce claim rejections and accelerate net collections.',
    ],
    deliverables: [
      {
        title: 'Clean Claim Submission & Scrubbing',
        description: 'Daily claim preparation with payer-rule scrubbing, modifier verification, and electronic EDI 837 transmission.',
        format: 'EDI 837 / EHR Portal',
      },
      {
        title: 'A/R Aging & Collection Reports',
        description: 'Detailed aging bucket tracking (0-30, 31-60, 61-90, 90+ days) with actionable payer follow-up summaries.',
        format: 'XLSX / PM Dashboard',
      },
      {
        title: 'ERA / EOB Payment Reconciliation',
        description: 'Line-by-line posting of ERA 835 remittances, patient responsibility balances, and contractual adjustments.',
        format: 'EDI 835 / CSV',
      },
    ],
    capabilities: [
      'Patient demographic entry and real-time insurance eligibility checks',
      'Custom specialty billing across primary care, surgery, radiology, and behavioral health',
      'Electronic and paper claim generation with strict pre-submission audits',
      'Proactive insurance A/R follow-up and underpayment variance tracking',
      'Patient statement coordination and balance reconciliation',
    ],
    inputRequirements: [
      'Secure VPN or cloud credentials to your Practice Management / EHR system',
      'Superbills, encounter forms, or daily clinical charge sheets',
      'Payer fee schedules and contracted reimbursement guidelines',
      'Signed Business Associate Agreement (BAA) and escalation contacts',
    ],
    whyItMatters:
      'Unworked claims and manual billing bottlenecks lock up working capital. Structured RCM workflows help claims go out clean and keep follow-up moving, so clinical teams can stay focused on patient care.',
  },
  'medical-coding': {
    id: 'medical-coding',
    category: 'healthcare-rcm',
    title: 'Medical Coding Services',
    shortTitle: 'Medical Coding',
    kicker: 'Precision Clinical Code Assignment',
    headline: 'Accuracy That Supports Better Outcomes.',
    summary:
      'Trained coding specialists translate clinical documentation into ICD-10-CM, CPT and HCPCS codes, and raise a query when the record needs more detail.',
    heroImage: IMAGES.medicalTranscription,
    overview: [
      'Precise medical coding sits at the center of compliant healthcare reimbursement. Under-coding forfeits earned revenue, while over-coding exposes providers to payer audits and regulatory risk.',
      'Our coding team reviews physician notes, operative reports, and diagnostic summaries to assign validated codes aligned with AMA, CMS, and specialty payer guidelines.',
    ],
    deliverables: [
      {
        title: 'Daily Encounter Coding Logs',
        description: 'Validated ICD-10-CM diagnosis codes, CPT procedure codes, HCPCS supply codes, and NCCI-compliant modifiers.',
        format: 'EHR Direct / XLSX',
      },
      {
        title: 'Documentation Query & Audit Notes',
        description: 'Structured clinical clarification flags identifying missing specificity, laterality, or medical necessity links.',
        format: 'PDF / Secure Portal',
      },
      {
        title: 'Compliance & Accuracy Summaries',
        description: 'Periodic quality audit metrics detailing code accuracy, modifier usage, and specialty payer trends.',
        format: 'XLSX / PDF',
      },
    ],
    capabilities: [
      'ICD-10-CM, CPT, and HCPCS Level II multi-specialty coding',
      'Evaluation & Management (E/M) leveling and surgical procedure coding',
      'NCCI edit verification and appropriate modifier assignment',
      'Inpatient DRG validation and outpatient facility coding support',
      'Retrospective coding audits and backlog clearance',
    ],
    inputRequirements: [
      'Access to clinical charts, operative reports, and discharge summaries',
      'Facility or practice coding guidelines and payer-specific policies',
      'Target turnaround schedule (24-hour or same-day encounter queues)',
    ],
    whyItMatters:
      'Clean, defensible coding helps reduce first-pass denials, satisfies payer medical necessity rules, and prepares your practice for compliance audits.',
  },
  'medical-transcription': {
    id: 'medical-transcription',
    category: 'healthcare-rcm',
    title: 'Medical Transcription Services',
    shortTitle: 'Medical Transcription',
    kicker: 'Accurate Clinical Documentation',
    headline: 'Clinical Information, Clearly Captured.',
    summary:
      'Dictated SOAP notes, H&P exams and operative reports, transcribed confidentially, proofread and formatted for physician sign-off.',
    heroImage: IMAGES.medicalTranscription,
    overview: [
      'Clinicians spend valuable hours documenting patient encounters. Cleverbuck Systems converts voice-recorded dictations from physicians, nurses, and specialists into structured, proofread medical records.',
      'Every transcript undergoes multi-stage quality proofreading for medical terminology, medication dosages, and clinical formatting before direct upload into your EHR or secure portal.',
    ],
    deliverables: [
      {
        title: 'Formatted Clinical Transcripts',
        description: 'Proofread H&P reports, SOAP notes, consultation letters, discharge summaries, and surgical reports.',
        format: 'HL7 / DOCX / PDF',
      },
      {
        title: 'Direct EHR Chart Population',
        description: 'Structured placement of transcribed narratives into designated EHR template fields ready for physician sign-off.',
        format: 'EHR Integration',
      },
      {
        title: 'STAT Priority Turnaround Queue',
        description: 'Expedited transcription delivery for urgent surgical, emergency, and inpatient consult dictations.',
        format: 'Encrypted SFTP / Portal',
      },
    ],
    capabilities: [
      'Multi-channel dictation intake (digital recorders, smartphone apps, toll-free phone)',
      'Multi-tier editorial proofreading for clinical accuracy and grammar',
      'Specialty fluency across cardiology, orthopedics, radiology, internal medicine, and surgery',
      'Seamless formatting to match clinic-specific templates and EHR schemas',
    ],
    inputRequirements: [
      'Encrypted audio dictation files (WAV, MP3, DSS, DS2) or dictation system feed',
      'Physician templates, signature blocks, and EHR formatting preferences',
      'Patient demographic roster for accurate record matching',
    ],
    whyItMatters:
      'Reliable transcription helps clear physician charting backlogs, supports timely referral communication, and establishes clear clinical records for downstream coding and billing.',
  },
  'denial-management': {
    id: 'denial-management',
    category: 'healthcare-rcm',
    title: 'Denial Management & Payer Support',
    shortTitle: 'Denial & Payer Support',
    kicker: 'Claim Recovery & Payer Operations',
    headline: 'Turning Denials Into Actionable Opportunities.',
    summary:
      'We find why claims are denied, prepare the appeal and follow it up for providers, and support payers with paper-to-EDI conversion, repricing and adjudication.',
    heroImage: IMAGES.healthcareRcm,
    overview: [
      'Denied and underpaid claims represent immediate revenue leakage. Our denial management analysts categorize CARC/RARC denial codes, gather clinical substantiation, and execute timely payer appeals.',
      'For healthcare payers and TPAs, Cleverbuck Systems also delivers back-office claims BPM and KPM workflows—converting paper claims to clean EDI, performing contract repricing, and identifying overpaid claims.',
    ],
    deliverables: [
      {
        title: 'Denial Root-Cause & Appeal Packages',
        description: 'Categorized denial trackers with corrected claims, medical necessity letters, and payer appeal submissions.',
        format: 'XLSX / Payer Portals',
      },
      {
        title: 'Paper-to-EDI Claims Conversion',
        description: 'High-accuracy digitization and validation of CMS-1500 and UB-04 paper claims into compliant EDI 837 feeds.',
        format: 'EDI 837 / XML',
      },
      {
        title: 'Claims Repricing & Overpayment Audits',
        description: 'Contract-based repricing worksheets, rule-based auto-adjudication exception reviews, and recovery logs.',
        format: 'CSV / Adjudication Feed',
      },
    ],
    capabilities: [
      'Denial categorization by CARC/RARC reason codes and payer trends',
      'Corrected claim rebilling and formal appeal letter preparation',
      'Payer claims BPM / KPM processing and rule-based auto-adjudication support',
      'High-volume paper-to-EDI conversion for CMS-1500 and UB-04 forms',
      'Overpayment identification and coordination of benefits (COB) verification',
    ],
    inputRequirements: [
      'ERA/EOB denial logs and payer rejection reports',
      'Supporting clinical records, authorizations, and referral documents',
      'Payer adjudication rulesets, fee schedules, or EDI companion guides',
    ],
    whyItMatters:
      'Structured denial recovery pursues revenue that might otherwise be written off, while careful payer claims processing helps avoid costly overpayments.',
  },
  'title-services': {
    id: 'title-services',
    category: 'title-rebar',
    title: 'Real Estate & Title Support Services',
    shortTitle: 'Real Estate & Title',
    highlights: [
      { name: 'Title Search', headline: 'Discover the Details Behind Every Record.', text: 'County record searches that trace ownership, mortgages, liens, judgments and tax status.' },
      { name: 'Title Abstracting', headline: 'Every Record Matters. Every Detail Counts.', text: 'Recorded deeds, plats, easements and lien instruments summarised and indexed in order.' },
      { name: 'Title Examination', headline: 'Thorough Review. Clearer Decisions.', text: 'Vesting, requirements and exceptions reviewed and prepared for the commitment draft.' },
    ],
    kicker: 'US Title Research & Closing Support',
    headline: 'Clarity Behind Every Property Transaction.',
    summary:
      'Title abstracting, chain-of-title verification, lien searches and examination support, available 24/7 to US attorneys, lenders and title companies.',
    heroImage: IMAGES.titleAbstract,
    overview: [
      'Real estate closings depend on clean, verified public records. Cleverbuck Systems partners with US title agencies, underwriters, lenders, and real estate attorneys to perform thorough county record searches and title examinations.',
      'Operating 24/7 with US time-zone alignment, our title specialists examine deed chains, mortgages, assignments, judgments, and municipal tax records so closings stay on schedule.',
    ],
    deliverables: [
      {
        title: 'Title Search & Abstract Reports',
        description: 'Complete ownership lineage, open mortgages, assignments, releases, judgments, and tax status summaries.',
        format: 'Structured PDF / Word',
      },
      {
        title: 'Title Examination & Commitment Drafts',
        description: 'Schedule A vesting details, Schedule B-I clearance requirements, and Schedule B-II exceptions.',
        format: 'Title Production Software / PDF',
      },
      {
        title: 'Indexed Public Record Packages',
        description: 'Chronologically bookmarked copies of recorded deeds, plats, easements, and lien instruments.',
        format: 'Bookmarked PDF',
      },
    ],
    capabilities: [
      'Current Owner, Two-Owner, and Full 40/60-Year Chain of Title searches',
      'Mortgage, deed of trust, assignment, and release verification',
      'Judgment, federal/state tax lien, HOA, and municipal assessment checks',
      'Vesting review, entity authority checks, and legal description verification',
      'Order entry, curative follow-up, and title commitment typing',
    ],
    inputRequirements: [
      'Property street address, County, and State jurisdiction',
      'Parcel Identification Number (APN / PIN / Tax ID)',
      'Requested search type (Current Owner, 2-Owner, Full Search) and underwriter templates',
    ],
    whyItMatters:
      'Missing an open lien or vesting defect delays settlement and creates claim exposure. Our multi-tier review gives title officers and attorneys clear, verifiable records before closing.',
  },
  'rebar-services': {
    id: 'rebar-services',
    category: 'title-rebar',
    title: 'Rebar Estimation & Detailing Services',
    shortTitle: 'Rebar Services',
    highlights: [
      { name: 'Quantity Take-offs', headline: 'Accurate Quantities. Smarter Planning.', text: 'Tonnage by member type, bar size, steel grade and pour phase for bidding and planning.' },
      { name: 'Shop Drawings', headline: 'From Structural Plans to Build-Ready Details.', text: '2D placing drawings with bar marks, lap splice details and section cuts.' },
      { name: 'Bar Bending Schedules', headline: 'Every Measurement. Every Bend. Precisely Detailed.', text: 'Cut lists with shape codes, bend dimensions, cutting lengths and bundle weights.' },
    ],
    kicker: 'Structural Steel Take-offs & Shop Drawings',
    headline: 'Precision Engineered Into Every Structure.',
    summary:
      'Quantity take-offs, 2D placing drawings and bar bending schedules prepared to ACI and CRSI standards for contractors, fabricators and structural teams.',
    heroImage: IMAGES.rebarDetailing,
    overview: [
      'Cleverbuck Systems supports US and international rebar fabricators and concrete contractors with dependable pre-bid estimation and construction-phase detailing.',
      'Our structural detailers translate architectural and structural contract drawings into clash-free 2D shop drawings, aSa estimation exports, PlanSwift visual markups, and fabrication-ready bar bending schedules.',
    ],
    deliverables: [
      {
        title: 'Rebar Quantity Take-offs',
        description: 'Exact rebar tonnage by member type, bar size (#3–#18), steel grade, and pour phase.',
        format: 'XLSX / aSa / PlanSwift',
      },
      {
        title: '2D Shop & Placing Drawings',
        description: 'Field-ready erection plans, lap splice details, bar marks, and congested joint section cuts.',
        format: 'DWG / Vector PDF',
      },
      {
        title: 'Bar Bending Schedules (BBS)',
        description: 'Fabrication cut lists with CRSI/ACI shape codes, bend dimensions, cutting lengths, and bundle weights.',
        format: 'PDF / CSV / aSa',
      },
    ],
    capabilities: [
      'Comprehensive rebar estimation for foundations, slabs, columns, shear walls, and bridges',
      '2D shop detailing compliant with ACI 318 and CRSI Manual of Standard Practice',
      'Bar Bending Schedules optimized to minimize shop shear-line off-cuts',
      'Accessory estimation (chairs, bolsters, tie wire, mechanical couplers)',
      'Addenda tracking and RFI coordination logs',
    ],
    inputRequirements: [
      'Architectural and structural contract drawing sets (PDF or DWG/CAD)',
      'Project structural general notes and Division 03 concrete specifications',
      'Fabricator stock bar lengths, lap criteria, and CAD layering preferences',
    ],
    whyItMatters:
      'Accurate take-offs protect bid margins, while clear shop drawings help ironworkers on site and reduce the risk of concrete pour delays.',
  },
};

export const HEALTHCARE_SERVICES_LIST = [
  {
    id: 'medical-billing' as const,
    code: '01',
    name: 'Medical Billing & RCM',
    description:
      'End-to-end revenue cycle management from eligibility verification and charge capture to clean claim submission, A/R follow-up, and ERA payment posting.',
  },
  {
    id: 'medical-coding' as const,
    code: '02',
    name: 'Medical Coding Services',
    description:
      'Compliant ICD-10-CM, CPT, HCPCS, and DRG coding by trained specialists using strict payer edits and clinical documentation audits.',
  },
  {
    id: 'medical-transcription' as const,
    code: '03',
    name: 'Medical Transcription',
    description:
      'Accurate transcription of physician voice dictations, SOAP notes, H&Ps, and operative reports with multi-tier clinical proofreading.',
  },
  {
    id: 'denial-management' as const,
    code: '04',
    name: 'Denial Management & Payer Support',
    description:
      'Root-cause denial appeals for providers alongside paper-to-EDI conversion, claims repricing, and auto-adjudication support for payers.',
  },
];

export const DATA_SECURITY_CONTROLS = [
  {
    title: 'Encrypted Data Handling',
    description:
      'Patient records, EDI feeds, title abstracts, and drawings are transmitted and stored using encrypted channels.',
  },
  {
    title: 'Secured Server Storage',
    description:
      'Centralized, access-hardened servers prevent local workstation storage and unauthorized external device transfers.',
  },
  {
    title: 'Strict Access Controls',
    description:
      'Role-based permissions and isolated project environments restrict sensitive PHI and property files strictly to assigned specialists.',
  },
  {
    title: 'Employee Security Training',
    description:
      'Mandatory onboarding and ongoing compliance training covering patient data confidentiality, NDA adherence, and clean-desk policy.',
  },
  {
    title: '24/7 CCTV Surveillance',
    description:
      'Physical facility access controls and continuous 24/7 CCTV monitoring across our Crosstown Square operations floor in Salem.',
  },
  {
    title: 'Multi-Tier Quality Audits',
    description:
      'Independent supervisor review checkpoints verify billing accuracy, code compliance, title vesting, and drawing tolerances prior to release.',
  },
];

export const INDUSTRIES = [
  {
    name: 'Hospitals & Health Systems',
    headline: 'Coordinated Revenue Work Across Departments.',
    description:
      'Full-cycle RCM, inpatient/outpatient coding, medical transcription, and A/R backlog recovery for multi-department facilities.',
  },
  {
    name: 'Physician Clinics & Multi-Specialty Groups',
    headline: 'Daily Billing That Keeps Pace With Patient Care.',
    description:
      'Daily charge entry, clean claim scrubbing, specialty coding, and patient balance follow-up integrated directly with your EHR.',
  },
  {
    name: 'Healthcare Payers & TPAs',
    headline: 'Structured Claims Work, From Paper to Payment.',
    description:
      'Back-office claims BPM/KPM, paper-to-EDI 837 conversion, contract repricing, and overpayment identification workflows.',
  },
  {
    name: 'US Title Companies & Underwriters',
    headline: 'Title Files Prepared for Confident Review.',
    description:
      '24/7 county record abstracting, chain-of-title verification, judgment searches, and Schedule A/B commitment preparation.',
  },
  {
    name: 'Real Estate Attorneys & Mortgage Lenders',
    headline: 'Know What the Record Shows Before Closing.',
    description:
      'Closing support, open mortgage verification, tax status checks, and title examination summaries across US jurisdictions.',
  },
  {
    name: 'Rebar Fabricators & General Contractors',
    headline: 'From Drawing Set to Fabrication-Ready Schedule.',
    description:
      'Pre-bid rebar quantity take-offs in Excel/aSa/PlanSwift, 2D placing drawings, and shop-ready bar bending schedules.',
  },
];

export const HOW_WE_WORK_STEPS = [
  {
    stepNumber: '01',
    title: 'Scope & Secure Onboarding',
    description:
      'Share your RCM guidelines, title search criteria, or structural drawing sets through encrypted intake channels under strict NDA.',
  },
  {
    stepNumber: '02',
    title: 'Workflow & System Alignment',
    description:
      'Our domain leads configure VPN/EHR access, payer edits, title production templates, or CAD/aSa standards to match your team.',
  },
  {
    stepNumber: '03',
    title: 'Dedicated Execution & QA',
    description:
      'Specialists at our Salem operations center execute coding, billing, title research, or detailing with multi-tier quality verification.',
  },
  {
    stepNumber: '04',
    title: 'Timely Delivery & Reporting',
    description:
      'Receive clean claims, denial logs, title packages, or shop drawings aligned with US business hours and transparent SLA tracking.',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    category: 'healthcare',
    question: 'Which EHR and Practice Management systems does Cleverbuck Systems support?',
    answer:
      'Our medical billing and coding teams work directly inside leading US Practice Management and EHR platforms via secure VPN or cloud portals, adapting seamlessly to your existing claim workflows and reporting dashboards.',
  },
  {
    category: 'healthcare',
    question: 'How do physicians submit dictations for Medical Transcription?',
    answer:
      'Practitioners can upload voice recordings through smartphone apps, digital dictation devices, encrypted web portals, or toll-free phone dictation lines. Completed transcripts are returned formatted directly into your EHR or preferred document format.',
  },
  {
    category: 'healthcare',
    question: 'Do you support both Healthcare Providers and Healthcare Payers?',
    answer:
      'Yes. For providers we handle full-cycle RCM, billing, ICD-10/CPT coding, transcription, and denial appeals. For payers and TPAs we provide claims BPM/KPM, paper-to-EDI conversion, repricing, and rule-based auto-adjudication support.',
  },
  {
    category: 'title-rebar',
    question: 'What Real Estate & Title Support services do you provide for US clients?',
    answer:
      'We support US title companies, lenders, and real estate attorneys with Current Owner, Two-Owner, and Full 40/60-Year title searches, mortgage and lien verification, tax status checks, and title examination commitment preparation.',
  },
  {
    category: 'title-rebar',
    question: 'What deliverables are included in your Rebar Services division?',
    answer:
      'Our rebar engineering team delivers quantity take-offs (Excel, aSa estimation exports, PlanSwift overlays), 2D shop and placing drawings (DWG/PDF), and CRSI/ACI-compliant Bar Bending Schedules.',
  },
  {
    category: 'general',
    question: 'How does Cleverbuck Systems protect sensitive client and patient data?',
    answer:
      'We use encrypted channels, secured centralized server storage (no local storage), strict role-based access controls, continuous employee data security training, and 24/7 CCTV surveillance across our Salem facility.',
  },
  {
    category: 'general',
    question: 'Where is Cleverbuck Systems located and how can US clients reach you?',
    answer:
      'Our operations center is located at D.No. 151/7, Crosstown Square, Omalur Main Road, Jagir Ammapalayam, Salem, Tamil Nadu 636302, India. US clients can reach our toll-free desk at (888) 524-3980, call +91 427 3500745, or email info@cleverbucksystems.com.',
  },
];
