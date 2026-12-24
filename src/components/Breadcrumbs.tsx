import React from 'react';
import { PageId } from '../types';

interface BreadcrumbsProps {
  items: {
    label: string;
    pageId?: PageId;
  }[];
  onNavigate: (page: PageId) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, onNavigate }) => {
  return (
    <nav aria-label="Breadcrumb" className="py-3">
      <ol className="flex items-center gap-2 text-xs text-[#667487] flex-wrap">
        <li>
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-[#0B7A73] transition-colors focus:outline-none"
          >
            Home
          </button>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={index}>
              <li aria-hidden="true" className="text-[#CBD5E1]">
                /
              </li>
              <li>
                {isLast || !item.pageId ? (
                  <span className="text-[#0F2C36] font-medium" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <button
                    onClick={() => item.pageId && onNavigate(item.pageId)}
                    className="hover:text-[#0B7A73] transition-colors focus:outline-none"
                  >
                    {item.label}
                  </button>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};
