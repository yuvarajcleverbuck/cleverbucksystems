export type PageId =
  | 'home'
  | 'about'
  | 'medical-billing'
  | 'medical-coding'
  | 'medical-transcription'
  | 'denial-management'
  | 'title-services'
  | 'rebar-services'
  | 'quote'
  | 'contact'
  | 'privacy-policy'
  | 'terms';

export type ServiceCategory = 'healthcare-rcm' | 'title-rebar';

export interface ServiceDetail {
  id: PageId;
  category: ServiceCategory;
  title: string;
  shortTitle: string;
  headline: string;
  highlights?: { name: string; headline: string; text: string }[];
  kicker: string;
  summary: string;
  heroImage: string;
  overview: string[];
  deliverables: {
    title: string;
    description: string;
    format: string;
  }[];
  capabilities: string[];
  inputRequirements: string[];
  whyItMatters: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'healthcare' | 'title-rebar';
}

export interface QuoteFormData {
  fullName: string;
  organization: string;
  workEmail: string;
  phone: string;
  serviceCategory: ServiceCategory;
  projectType: string;
  scopeDescription: string;
  estimatedTimeline: string;
  fileName?: string;
  fileSize?: string;
}
