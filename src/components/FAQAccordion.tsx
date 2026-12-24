import React, { useState } from 'react';
import { FAQItem } from '../types';
import { ChevronDown } from 'lucide-react';

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenFirst?: boolean;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({
  items,
  defaultOpenFirst = false,
}) => {
  const [openIndices, setOpenIndices] = useState<number[]>(defaultOpenFirst ? [0] : []);
  const [activeFilter, setActiveFilter] = useState<'all' | 'healthcare' | 'title-rebar'>('all');

  const filteredItems = items.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="w-full">
      {/* Category Filter Controls */}
      <div className="flex items-center gap-1 p-1 bg-[#E6F4F3] rounded-lg max-w-md mb-6">
        <button
          type="button"
          onClick={() => {
            setActiveFilter('all');
            setOpenIndices([0]);
          }}
          className={`flex-1 py-1.5 px-1 sm:px-3 text-xs font-semibold rounded-md transition-colors sm:whitespace-nowrap ${
            activeFilter === 'all'
              ? 'bg-white text-[#0F2C36] shadow-xs'
              : 'text-[#667487] hover:text-[#0F2C36]'
          }`}
        >
          All Topics
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveFilter('healthcare');
            setOpenIndices([0]);
          }}
          className={`flex-1 py-1.5 px-1 sm:px-3 text-xs font-semibold rounded-md transition-colors sm:whitespace-nowrap ${
            activeFilter === 'healthcare'
              ? 'bg-white text-[#0F2C36] shadow-xs'
              : 'text-[#667487] hover:text-[#0F2C36]'
          }`}
        >
          Healthcare RCM
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveFilter('title-rebar');
            setOpenIndices([0]);
          }}
          className={`flex-1 py-1.5 px-1 sm:px-3 text-xs font-semibold rounded-md transition-colors sm:whitespace-nowrap ${
            activeFilter === 'title-rebar'
              ? 'bg-white text-[#0F2C36] shadow-xs'
              : 'text-[#667487] hover:text-[#0F2C36]'
          }`}
        >
          Title &amp; Rebar
        </button>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredItems.map((item, index) => {
          const isOpen = openIndices.includes(index);
          const headingId = `faq-heading-${index}`;
          const contentId = `faq-content-${index}`;

          return (
            <div
              key={index}
              className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden transition-colors"
            >
              <h3>
                <button
                  type="button"
                  id={headingId}
                  aria-expanded={isOpen}
                  aria-controls={contentId}
                  onClick={() => toggleIndex(index)}
                  className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 font-semibold text-[#0F2C36] hover:text-[#0B7A73] transition-colors focus:outline-none"
                >
                  <span className="text-base">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#667487] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0B7A73]' : ''
                    }`}
                  />
                </button>
              </h3>

              {isOpen && (
                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={headingId}
                  className="px-5 pb-5 pt-1 text-sm text-[#263445] leading-relaxed border-t border-[#F1F5F9]"
                >
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
