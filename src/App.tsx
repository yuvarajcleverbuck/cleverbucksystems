import { useState, useEffect } from 'react';
import { PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicePage } from './pages/ServicePage';
import { QuotePage } from './pages/QuotePage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  useEffect(() => {
    const parseHash = (): PageId => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      const validPages: PageId[] = [
        'home',
        'about',
        'medical-billing',
        'medical-coding',
        'medical-transcription',
        'denial-management',
        'title-services',
        'rebar-services',
        'quote',
        'contact',
        'privacy-policy',
        'terms',
      ];
      if (validPages.includes(hash as PageId)) {
        return hash as PageId;
      }
      return 'home';
    };

    setCurrentPage(parseHash());

    const handleHashChange = () => {
      setCurrentPage(parseHash());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#263445]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 bg-[#0F2C36] text-white px-4 py-2 rounded-md font-semibold text-xs shadow-lg"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}

        {currentPage === 'medical-billing' && (
          <ServicePage pageId="medical-billing" onNavigate={handleNavigate} />
        )}
        {currentPage === 'medical-coding' && (
          <ServicePage pageId="medical-coding" onNavigate={handleNavigate} />
        )}
        {currentPage === 'medical-transcription' && (
          <ServicePage pageId="medical-transcription" onNavigate={handleNavigate} />
        )}
        {currentPage === 'denial-management' && (
          <ServicePage pageId="denial-management" onNavigate={handleNavigate} />
        )}

        {currentPage === 'title-services' && (
          <ServicePage pageId="title-services" onNavigate={handleNavigate} />
        )}
        {currentPage === 'rebar-services' && (
          <ServicePage pageId="rebar-services" onNavigate={handleNavigate} />
        )}

        {currentPage === 'quote' && <QuotePage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        {currentPage === 'privacy-policy' && (
          <LegalPage pageId="privacy-policy" onNavigate={handleNavigate} />
        )}
        {currentPage === 'terms' && (
          <LegalPage pageId="terms" onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
