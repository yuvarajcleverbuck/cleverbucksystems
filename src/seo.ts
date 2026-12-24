import { PageId } from './types';
import { SERVICES_DATA } from './data/companyData';

const NAME = 'Cleverbuck Systems';

export const getPageMetadata = (page: PageId): { title: string; description: string } => {
  const service = SERVICES_DATA[page];
  if (service) return { title: `${service.title} | ${NAME}`, description: service.summary };

  switch (page) {
    case 'about':
      return {
        title: `About ${NAME} | Healthcare RCM, Title & Rebar Outsourcing`,
        description:
          'Cleverbuck Systems Pvt. Ltd. is an outsourcing and IT services company in Salem, India supporting US healthcare, title and construction teams.',
      };
    case 'quote':
      return {
        title: `Request a Quote | ${NAME}`,
        description: 'Tell us about your healthcare billing, coding, title or rebar work and receive a scoped quote from Cleverbuck Systems.',
      };
    case 'contact':
      return {
        title: `Contact Us | ${NAME}`,
        description: 'Contact Cleverbuck Systems: US (888) 524-3980, India +91 427 3500745, or info@cleverbucksystems.com.',
      };
    case 'privacy-policy':
      return { title: `Privacy Policy | ${NAME}`, description: 'How Cleverbuck Systems handles business contact information, project files and confidentiality.' };
    case 'terms':
      return { title: `Terms & Conditions | ${NAME}`, description: 'Terms of engagement and service scope for Cleverbuck Systems services.' };
    default:
      return {
        title: `${NAME} | Healthcare RCM, Medical Billing, Title & Rebar Outsourcing`,
        description:
          'Cleverbuck Systems Pvt. Ltd. delivers healthcare revenue cycle management, medical billing, coding, transcription, denial management, US real estate title support, and rebar services.',
      };
  }
};
