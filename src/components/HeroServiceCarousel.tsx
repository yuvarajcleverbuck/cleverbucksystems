import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PageId } from '../types';
import { IMAGES } from '../data/companyData';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowRight,
  Stethoscope,
  ClipboardCheck,
  ShieldCheck,
  FileCheck2,
  Layers,
} from 'lucide-react';

interface CarouselSlide {
  id: string;
  pageId: PageId;
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  alt: string;
}

const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: '01',
    pageId: 'medical-billing',
    kicker: 'Medical Billing & RCM',
    title: 'Every Claim. Carefully Managed.',
    description:
      'Full-cycle billing, insurance verification, clean claim scrubbing, and proactive A/R follow-up inside your EHR.',
    ctaLabel: 'Explore Billing & RCM',
    image: IMAGES.healthcareRcm,
    alt: 'Healthcare billing specialist reviewing medical claims analytics and RCM metrics',
  },
  {
    id: '02',
    pageId: 'medical-coding',
    kicker: 'Medical Coding & Transcription',
    title: 'Accuracy That Supports Better Outcomes.',
    description:
      'Compliant ICD-10-CM, CPT, and HCPCS coding paired with accurate, proofread physician dictation transcripts.',
    ctaLabel: 'Explore Coding Services',
    image: IMAGES.medicalTranscription,
    alt: 'Medical coding and transcription specialist formatting clinical encounter documentation',
  },
  {
    id: '03',
    pageId: 'denial-management',
    kicker: 'Denial Management & Payer Support',
    title: 'Turning Denials Into Actionable Opportunities.',
    description:
      'Root-cause denial appeals alongside paper-to-EDI 837 conversion, contract repricing, and auto-adjudication.',
    ctaLabel: 'Explore Payer & Denials',
    image: IMAGES.healthcareRcm,
    alt: 'Specialist reviewing healthcare claims and denials',
  },
  {
    id: '04',
    pageId: 'title-services',
    kicker: 'Title Abstracting & Examination',
    title: 'Clarity Behind Every Property Transaction.',
    description:
      '24/7 county record searches, chain-of-title verification, and commitment prep for US attorneys and title agencies.',
    ctaLabel: 'Explore Title Services',
    image: IMAGES.titleAbstract,
    alt: 'Real estate title abstracting records and closing examination desk',
  },
  {
    id: '05',
    pageId: 'rebar-services',
    kicker: 'Rebar Estimation & 2D Detailing',
    title: 'Precision Engineered Into Every Structure.',
    description:
      'Exact quantity take-offs in Excel, aSa, and PlanSwift alongside 2D shop drawings and CRSI bar bending schedules.',
    ctaLabel: 'Explore Rebar Services',
    image: IMAGES.rebarDetailing,
    alt: 'Structural engineering 2D rebar shop drawings and detailing specifications',
  },
];

const SLIDE_TRANSLATE_CLASSES = [
  'translate-x-0',
  '-translate-x-[100%]',
  '-translate-x-[200%]',
  '-translate-x-[300%]',
  '-translate-x-[400%]',
];

const SLIDE_FALLBACK_ICONS = [
  Stethoscope,
  ClipboardCheck,
  ShieldCheck,
  FileCheck2,
  Layers,
];

interface HeroServiceCarouselProps {
  onNavigate: (page: PageId) => void;
}

export const HeroServiceCarousel: React.FC<HeroServiceCarouselProps> = ({ onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isCooldownPaused, setIsCooldownPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const cooldownTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Track browser/OS Reduce Motion preference dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Cleanup cooldown timer on unmount
  useEffect(() => {
    return () => {
      if (cooldownTimerRef.current !== null) {
        window.clearTimeout(cooldownTimerRef.current);
      }
    };
  }, []);

  const triggerInteractionCooldown = useCallback(() => {
    setIsCooldownPaused(true);
    if (cooldownTimerRef.current !== null) {
      window.clearTimeout(cooldownTimerRef.current);
    }
    cooldownTimerRef.current = window.setTimeout(() => {
      setIsCooldownPaused(false);
      cooldownTimerRef.current = null;
    }, 8000);
  }, []);

  const shouldAutoPlay =
    !prefersReducedMotion &&
    !isUserPaused &&
    !isHovered &&
    !isFocusWithin &&
    !isCooldownPaused;

  // Automatic 3-second advance loop
  useEffect(() => {
    if (!shouldAutoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [shouldAutoPlay]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length);
    triggerInteractionCooldown();
  }, [triggerInteractionCooldown]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    triggerInteractionCooldown();
  }, [triggerInteractionCooldown]);

  const handleSelectSlide = useCallback(
    (index: number) => {
      setActiveIndex(index);
      triggerInteractionCooldown();
    },
    [triggerInteractionCooldown]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || e.changedTouches.length === 0) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleBlurCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setIsFocusWithin(false);
    }
  };

  const currentSlide = CAROUSEL_SLIDES[activeIndex];
  const slideCounter = `${String(activeIndex + 1).padStart(2, '0')} / ${String(
    CAROUSEL_SLIDES.length
  ).padStart(2, '0')}`;
  const isPausedLocked = isUserPaused || prefersReducedMotion;

  return (
    <div
      className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#091E26] h-[410px] sm:h-[440px] lg:h-[clamp(370px,calc(100svh-320px),460px)] select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6FE3D8]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Cleverbuck Systems Service Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusWithin(true)}
      onBlurCapture={handleBlurCapture}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Horizontal Slide Track */}
      <div
        className={`flex h-full ${
          prefersReducedMotion ? 'transition-none' : 'transition-transform duration-500 ease-out'
        } ${SLIDE_TRANSLATE_CLASSES[activeIndex]}`}
      >
        {CAROUSEL_SLIDES.map((slide, index) => {
          const FallbackIcon = SLIDE_FALLBACK_ICONS[index % SLIDE_FALLBACK_ICONS.length];
          const hasFailed = !!failedImages[slide.id];

          return (
            <div
              key={slide.id}
              aria-hidden={index !== activeIndex}
              className="w-full h-full shrink-0 relative bg-[#0F2C36]"
            >
              {hasFailed ? (
                <div className="w-full h-full bg-gradient-to-br from-[#0F2C36] via-[#163F4D] to-[#091E26] flex flex-col items-center justify-center p-8 pb-44 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#6FE3D8] mb-3">
                    <FallbackIcon className="w-7 h-7" />
                  </div>
                  <span className="text-xs font-mono text-[#6FE3D8] uppercase tracking-wider">
                    {slide.kicker}
                  </span>
                  <span className="text-base font-bold text-white mt-1">
                    {slide.title}
                  </span>
                </div>
              ) : (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${index === activeIndex ? 'drift' : ''}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [slide.id]: true,
                    }))
                  }
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Dark Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#091E26]/95 via-[#091E26]/35 to-[#091E26]/20 pointer-events-none z-10" />

      {/* Top-Right Counter & Pause/Play Controls */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <span
          className="px-2.5 py-1 rounded-md bg-[#0F2C36] border border-white/15 text-xs font-mono font-medium text-white tabular-nums"
          aria-live="polite"
        >
          {slideCounter}
        </span>
        <button
          type="button"
          onClick={() => {
            if (prefersReducedMotion) return;
            setIsUserPaused((prev) => !prev);
          }}
          disabled={prefersReducedMotion}
          aria-pressed={isPausedLocked}
          aria-label={isPausedLocked ? 'Resume service carousel' : 'Pause service carousel'}
          className="w-8 h-8 rounded-md bg-[#0F2C36] hover:bg-[#163F4D] border border-white/15 text-white flex items-center justify-center transition-colors disabled:opacity-60"
        >
          {isPausedLocked ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Circular Left / Right Arrow Buttons */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous service slide"
        className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#0F2C36] shadow-md flex items-center justify-center transition-transform duration-150 hover:scale-105"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Next service slide"
        className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#0F2C36] shadow-md flex items-center justify-center transition-transform duration-150 hover:scale-105"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Solid Caption Card (No Blur) */}
      <div className="absolute bottom-4 left-4 right-4 z-20 p-4 sm:p-5 bg-[#0F2C36] rounded-xl border border-white/15 text-white shadow-lg">
        <div className="text-xs font-mono text-[#6FE3D8] mb-1">
          {currentSlide.kicker}
        </div>
        <h2 className="text-base sm:text-lg font-bold text-white leading-snug mb-1.5">
          {currentSlide.title}
        </h2>
        <p className="text-xs text-white/80 leading-relaxed line-clamp-2 mb-4">
          {currentSlide.description}
        </p>

        <div className="flex items-center justify-between gap-4">
          {/* 5 Indicator Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Select service slide">
            {CAROUSEL_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${slide.kicker}`}
                  onClick={() => handleSelectSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-6 bg-[#6FE3D8]'
                      : 'w-1.5 bg-white/35 hover:bg-white/65'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onNavigate(currentSlide.pageId)}
            className="text-xs font-semibold text-[#6FE3D8] hover:text-white flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 group"
          >
            <span>{currentSlide.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
