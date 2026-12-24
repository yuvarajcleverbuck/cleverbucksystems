import { PageId, ServiceCategory } from '../types';

/** What the visitor was looking at when they asked for a quote, so the form opens with it selected. */
export type QuoteChoice = { category: ServiceCategory; projectType: string };

export const QUOTE_CHOICES: Partial<Record<PageId, QuoteChoice>> = {
  'medical-billing': { category: 'healthcare-rcm', projectType: 'Full-Cycle Medical Billing & RCM' },
  'medical-coding': { category: 'healthcare-rcm', projectType: 'Medical Coding (ICD-10-CM / CPT / HCPCS)' },
  'medical-transcription': { category: 'healthcare-rcm', projectType: 'Medical Transcription & EHR Documentation' },
  'denial-management': { category: 'healthcare-rcm', projectType: 'Denial Management & A/R Recovery' },
  'title-services': { category: 'title-rebar', projectType: 'US Title Abstracting & Chain of Title Search' },
  'rebar-services': { category: 'title-rebar', projectType: 'Rebar Quantity Take-offs (Excel / aSa / PlanSwift)' },
};

let pending: QuoteChoice | undefined;

export const setQuoteChoice = (choice: QuoteChoice | undefined) => {
  pending = choice;
};
export const getQuoteChoice = () => pending;
