import React, { useState, useEffect, useRef } from 'react';
import { PageId } from '../types';
import { PageLink } from './PageLink';
import { COMPANY_INFO } from '../data/companyData';
import { EmailLink } from './EmailLink';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CORPORATE_EASE } from './MotionPrimitives';

// Title and rebar each have one page, so their entries all open it
const MOBILE_GROUPS: { label: string; links: [string, PageId][] }[] = [
  {
    label: 'Healthcare Revenue Cycle Management',
    links: [
      ['Medical Billing & RCM', 'medical-billing'],
      ['Medical Coding Services', 'medical-coding'],
      ['Medical Transcription', 'medical-transcription'],
      ['Denial Management & Payer Support', 'denial-management'],
    ],
  },
  {
    label: 'Real Estate & Title Support',
    links: [
      ['Title Search', 'title-services'],
      ['Title Abstracting', 'title-services'],
      ['Title Examination', 'title-services'],
    ],
  },
  {
    label: 'Rebar Estimation & Detailing',
    links: [
      ['Quantity Take-offs', 'rebar-services'],
      ['Shop Drawings', 'rebar-services'],
      ['Bar Bending Schedules', 'rebar-services'],
    ],
  },
];

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [healthcareMenuOpen, setHealthcareMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const healthcareDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (healthcareDropdownRef.current && !healthcareDropdownRef.current.contains(event.target as Node)) {
        setHealthcareMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setHealthcareMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const closeMenus = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setHealthcareMenuOpen(false);
      setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', closeMenus);
    return () => window.removeEventListener('keydown', closeMenus);
  }, []);

  const [openGroup, setOpenGroup] = useState<string | null>(null);

  // Open the group that holds the current page
  useEffect(() => {
    const current = MOBILE_GROUPS.find((group) => group.links.some(([, page]) => page === currentPage));
    setOpenGroup((current ?? MOBILE_GROUPS[0]).label);
  }, [currentPage]);

  const mainLink = (page: PageId) =>
    `block w-full text-left px-3 py-2.5 min-h-[44px] text-base font-semibold rounded-md hover:bg-[#F5F7FA] transition-colors ${
      currentPage === page ? 'text-[#0B7A73] bg-[#E6F4F3]/60' : 'text-[#0F2C36]'
    }`;

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setHealthcareMenuOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar for Direct Contact */}
      <div className="bg-[#0F2C36] text-white/80 text-xs py-2 px-4 sm:px-8 border-b border-white/10 hidden sm:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden xl:flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <span className="text-white/55">Operations Center:</span>
              <span className="text-white">Salem, Tamil Nadu, India</span>
            </span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-1.5">
              <span className="text-white/55">Coverage:</span>
              <span className="text-white">24/7 US &amp; Global Delivery</span>
            </span>
          </div>
          <div className="ml-auto flex flex-wrap items-center justify-end gap-x-5 gap-y-1">
            <a
              href={`tel:${COMPANY_INFO.usPhoneRaw}`}
              className="text-white/90 hover:text-white transition-colors tabular-nums"
            >
              US: {COMPANY_INFO.usPhoneDisplay}
            </a>
            <span className="text-white/20">|</span>
            <a
              href={`tel:${COMPANY_INFO.indiaPhoneRaw}`}
              className="text-white/90 hover:text-white transition-colors tabular-nums"
            >
              IN: {COMPANY_INFO.indiaPhoneDisplay}
            </a>
            <span className="text-white/20">|</span>
            <EmailLink
              to={COMPANY_INFO.salesEmail}
              className="text-white/90 hover:text-white transition-colors"
            >
              {COMPANY_INFO.salesEmail}
            </EmailLink>
          </div>
        </div>
      </div>

      {/* Main Top Bar: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#E2E8F0] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-[88px] sm:h-28 flex items-center justify-between gap-3 xl:gap-8">

          {/* Zone 1: Brand Logo */}
          <PageLink
            page="home"
            onFollow={() => handleNavClick('home')}
            className="flex items-center focus:outline-none shrink-0 group py-1"
            aria-label="Cleverbuck Systems Home"
          >
            <img
              src="/assets/aistudio/cleverbuck-logo.png"
              alt="Cleverbuck Systems"
              referrerPolicy="no-referrer"
              className="h-[84px] sm:h-[108px] w-auto object-contain shrink-0"
            />
          </PageLink>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            className="main-nav hidden lg:flex items-center gap-4 xl:gap-7 text-sm font-medium text-[#263445]"
            aria-label="Main Navigation"
          >
            <PageLink
              page="home"
              onFollow={() => handleNavClick('home')}
              className={`hover:text-[#0B7A73] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'home' ? 'text-[#0B7A73] font-semibold' : ''
              }`}
            >
              Home
            </PageLink>

            {/* Healthcare RCM Dropdown */}
            <div className="relative" ref={healthcareDropdownRef}>
              <button
                type="button"
                onClick={() => {
                  setHealthcareMenuOpen(!healthcareMenuOpen);
                }}
                className={`flex items-center gap-1.5 hover:text-[#0B7A73] transition-colors whitespace-nowrap shrink-0 py-2 ${
                  [
                    'medical-billing',
                    'medical-coding',
                    'medical-transcription',
                    'denial-management',
                  ].includes(currentPage)
                    ? 'text-[#0B7A73] font-semibold'
                    : ''
                }`}
                aria-expanded={healthcareMenuOpen}
                aria-haspopup="true"
              >
                <span>Healthcare RCM</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    healthcareMenuOpen ? 'rotate-180 text-[#0B7A73]' : 'text-[#667487]'
                  }`}
                />
              </button>

              <AnimatePresence>
              {healthcareMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-[#E2E8F0] p-2 z-50">
                  <div className="px-3 py-2 text-xs font-semibold text-[#667487] uppercase tracking-wider border-b border-[#F1F5F9]">
                    Healthcare Revenue Cycle
                  </div>
                  <div className="py-1">
                    <PageLink
                      page="medical-billing"
                      onFollow={() => handleNavClick('medical-billing')}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm text-[#263445] transition-colors group flex flex-col"
                    >
                      <span className="font-medium text-[#0F2C36] group-hover:text-[#0B7A73]">
                        Medical Billing &amp; RCM
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Every Claim. Carefully Managed.
                      </span>
                    </PageLink>
                    <PageLink
                      page="medical-coding"
                      onFollow={() => handleNavClick('medical-coding')}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm text-[#263445] transition-colors group flex flex-col"
                    >
                      <span className="font-medium text-[#0F2C36] group-hover:text-[#0B7A73]">
                        Medical Coding Services
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Accuracy That Supports Better Outcomes.
                      </span>
                    </PageLink>
                    <PageLink
                      page="medical-transcription"
                      onFollow={() => handleNavClick('medical-transcription')}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm text-[#263445] transition-colors group flex flex-col"
                    >
                      <span className="font-medium text-[#0F2C36] group-hover:text-[#0B7A73]">
                        Medical Transcription
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Clinical Information, Clearly Captured.
                      </span>
                    </PageLink>
                    <PageLink
                      page="denial-management"
                      onFollow={() => handleNavClick('denial-management')}
                      className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F5F7FA] text-sm text-[#263445] transition-colors group flex flex-col"
                    >
                      <span className="font-medium text-[#0F2C36] group-hover:text-[#0B7A73]">
                        Denial Management &amp; Payer Support
                      </span>
                      <span className="text-xs text-[#667487] mt-0.5">
                        Turning Denials Into Actionable Opportunities.
                      </span>
                    </PageLink>
                  </div>
                </motion.div>
              )}
              </AnimatePresence>
            </div>

            {/* Title Services (Separate Menu Item) */}
            <PageLink
              page="title-services"
              onFollow={() => handleNavClick('title-services')}
              className={`hover:text-[#0B7A73] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'title-services' ? 'text-[#0B7A73] font-semibold' : ''
              }`}
            >
              Title Services
            </PageLink>

            {/* Rebar Services (Separate Menu Item) */}
            <PageLink
              page="rebar-services"
              onFollow={() => handleNavClick('rebar-services')}
              className={`hover:text-[#0B7A73] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'rebar-services' ? 'text-[#0B7A73] font-semibold' : ''
              }`}
            >
              Rebar Services
            </PageLink>

            <PageLink
              page="about"
              onFollow={() => handleNavClick('about')}
              className={`hover:text-[#0B7A73] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'about' ? 'text-[#0B7A73] font-semibold' : ''
              }`}
            >
              About
            </PageLink>

            <PageLink
              page="contact"
              onFollow={() => handleNavClick('contact')}
              className={`hover:text-[#0B7A73] transition-colors whitespace-nowrap shrink-0 py-2 ${
                currentPage === 'contact' ? 'text-[#0B7A73] font-semibold' : ''
              }`}
            >
              Contact
            </PageLink>
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <PageLink
              page="quote"
              onFollow={() => handleNavClick('quote')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm flex items-center gap-2 group"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </PageLink>
          </div>

          {/* Mobile hamburger trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#263445] hover:text-[#0F2C36] focus:outline-none"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Tablet & mobile drawer: each service group opens and closes */}
        <AnimatePresence initial={false}>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: CORPORATE_EASE }}
              aria-label="Mobile Navigation"
              className="lg:hidden bg-white border-t border-[#E2E8F0] px-4 pt-3 pb-6 shadow-xl max-h-[75vh] overflow-y-auto"
            >
              <div className="flex flex-col space-y-1">
                <PageLink page="home" onFollow={() => handleNavClick('home')} className={mainLink('home')}>
                  Home
                </PageLink>

                {MOBILE_GROUPS.map((group) => {
                  const open = openGroup === group.label;
                  const active = group.links.some(([, page]) => page === currentPage);
                  return (
                    <div key={group.label} className="border-t border-[#F1F5F9] pt-1">
                      <button
                        type="button"
                        onClick={() => setOpenGroup(open ? null : group.label)}
                        aria-expanded={open}
                        className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 min-h-[44px] text-left rounded-md hover:bg-[#F5F7FA] transition-colors ${
                          active ? 'text-[#0B7A73]' : 'text-[#0F2C36]'
                        }`}
                      >
                        <span className="text-sm font-semibold leading-snug">{group.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${open ? 'rotate-180 text-[#0B7A73]' : 'text-[#667487]'}`}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {open && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: CORPORATE_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pl-3 pr-1 pb-2 flex flex-col space-y-1">
                              {group.links.map(([name, page]) => (
                                <PageLink
                                  key={name}
                                  page={page}
                                  onFollow={() => handleNavClick(page)}
                                  className={`text-left px-3 py-2.5 min-h-[44px] text-sm rounded-md hover:bg-[#F5F7FA] leading-snug ${
                                    currentPage === page && group.links.filter(([, p]) => p === page).length === 1 ? 'text-[#0B7A73] font-semibold bg-[#E6F4F3]/60' : 'text-[#263445] hover:text-[#0B7A73]'
                                  }`}
                                >
                                  {name}
                                </PageLink>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <div className="pt-2 border-t border-[#F1F5F9] space-y-1">
                  <PageLink page="about" onFollow={() => handleNavClick('about')} className={mainLink('about')}>
                    About
                  </PageLink>
                  <PageLink page="contact" onFollow={() => handleNavClick('contact')} className={mainLink('contact')}>
                    Contact
                  </PageLink>
                </div>

                <div className="pt-4 px-3">
                  <PageLink
                    page="quote"
                    onFollow={() => handleNavClick('quote')}
                    className="block w-full py-3 px-4 min-h-[44px] text-center font-semibold text-white bg-[#0B7A73] hover:bg-[#08615B] rounded-lg shadow-sm"
                  >
                    Request a Quote
                  </PageLink>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
