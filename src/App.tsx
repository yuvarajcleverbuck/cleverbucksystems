import { useState, useEffect, useLayoutEffect, useRef, lazy, Suspense } from 'react';
import { PageId } from './types';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { SplashScreen } from './components/SplashScreen';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { QUOTE_CHOICES, setQuoteChoice } from './components/quoteChoice';
import { EmailFallbackPanel } from './components/EmailFallbackPanel';
import { getPageMetadata } from './seo';
import { SITE_URL, pagePath, readLocation } from './routes';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ServicePage = lazy(() => import('./pages/ServicePage').then((m) => ({ default: m.ServicePage })));
const QuotePage = lazy(() => import('./pages/QuotePage').then((m) => ({ default: m.QuotePage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(readLocation);
  // The opening screen shows once per visit, and only when someone arrives on the home page
  const [showSplash, setShowSplash] = useState(() => {
    if (readLocation() !== 'home') return false;
    try {
      if (sessionStorage.getItem('splash-seen')) return false;
      sessionStorage.setItem('splash-seen', '1');
    } catch {
      // storage blocked: just show it
    }
    return true;
  });

  useEffect(() => {
    const syncWithAddress = () => setCurrentPage(readLocation());
    // popstate covers back/forward; hashchange catches old `#about` links typed into an open tab.
    window.addEventListener('popstate', syncWithAddress);
    window.addEventListener('hashchange', syncWithAddress);
    return () => {
      window.removeEventListener('popstate', syncWithAddress);
      window.removeEventListener('hashchange', syncWithAddress);
    };
  }, []);

  useEffect(() => {
    const { title, description } = getPageMetadata(currentPage);
    document.title = title;
    const updateMeta = (selector: string, content: string) => document.querySelector(selector)?.setAttribute('content', content);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + pagePath(currentPage));
    updateMeta('meta[property="og:url"]', SITE_URL + pagePath(currentPage));
    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', title);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[name="twitter:title"]', title);
    updateMeta('meta[name="twitter:description"]', description);
  }, [currentPage]);

  // Every page change, including Back and Forward, starts at the top. Done after the new page is in place,
  // so a smooth scroll from the old page can't get cut short.
  const hasNavigated = useRef(false);
  useLayoutEffect(() => {
    if (!hasNavigated.current) {
      hasNavigated.current = true;
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentPage]);

  const handleNavigate = (page: PageId) => {
    // Asking for a quote from a service page selects that service in the form
    if (page === 'quote' && QUOTE_CHOICES[currentPage]) setQuoteChoice(QUOTE_CHOICES[currentPage]);
    const path = pagePath(page);
    if (window.location.pathname !== path || window.location.hash) window.history.pushState(null, '', path);
    if (page === currentPage) window.scrollTo({ top: 0, behavior: 'smooth' });
    else setCurrentPage(page);
  };

  return (
    <MotionConfig reducedMotion="user">
    <AnimatePresence>{showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}</AnimatePresence>
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#263445]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 bg-[#0F2C36] text-white px-4 py-2 rounded-md font-semibold text-xs shadow-lg"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
        <Suspense fallback={<div className="min-h-screen" />}>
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
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} />
      <EmailFallbackPanel />
    </div>
    </MotionConfig>
  );
}
