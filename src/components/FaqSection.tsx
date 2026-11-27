'use client';

import { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { FAQ_ITEMS, type FaqCategory } from '../data/insuranceData';
import { filterFaqs } from '../utils/quoteLogic';

const CATEGORY_TABS: Array<{ id: FaqCategory; label: string }> = [
  { id: 'all', label: 'All (9)' },
  { id: 'consultation', label: 'Consultation & Privacy' },
  { id: 'coverage', label: 'Coverage Details' },
  { id: 'claims', label: 'Claims & Renewals' },
];

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleFaqs = filterFaqs(FAQ_ITEMS, category, searchQuery);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-16 lg:py-20 bg-[#FAF8FC] border-b border-[#E5D9EE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left intro + filter controls */}
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#CC141B] mb-2">
              Plain-Language Answers
            </p>
            <h2
              className="font-display font-extrabold text-[#4A146B] tracking-tight text-balance"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }}
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#43394D] leading-relaxed">
              Clear answers on consultation fees, spam-free communication, policy scope, claim
              support, and existing policy reviews.
            </p>

            {/* Search Input */}
            <div className="mt-6">
              <label htmlFor="faq-search" className="sr-only">
                Search frequently asked questions
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#6B5D7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="faq-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search e.g., STOP, HR, spam, renewal..."
                  className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] placeholder:text-[#8E7FA0] focus:outline-none focus:border-[#4A146B]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear FAQ search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B5D7A] hover:text-[#4A146B] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter FAQ by topic"
              className="mt-4 flex flex-wrap gap-2"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#4A146B] text-white border-[#4A146B]'
                        : 'bg-white text-[#4A3F55] border-[#DFD0EC] hover:border-[#4A146B] hover:text-[#4A146B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right accordion list */}
          <div className="lg:col-span-8">
            <div className="rounded-xl bg-white border border-[#DFD0EC] divide-y divide-[#EFE7F5]">
              {visibleFaqs.length > 0 ? (
                visibleFaqs.map((item) => {
                  const isOpen = openId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  return (
                    <div key={item.id} className="px-6 py-1">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleToggle(item.id)}
                          className="w-full py-4 flex items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A146B]"
                        >
                          <span className="min-w-0">
                            <span className="block text-[11px] font-medium text-[#6B5D7A] mb-1">
                              {item.categoryLabel}
                            </span>
                            <span className="block font-display text-base font-bold text-[#4A146B] leading-snug">
                              {item.question}
                            </span>
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-[#4A146B] shrink-0 mt-1 transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      {isOpen && (
                        <div
                          id={panelId}
                          className="pb-5 pr-8 text-sm sm:text-[15px] leading-[1.65] text-[#362D40]"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="p-8 text-center">
                  <p className="font-display text-base font-bold text-[#4A146B]">
                    No matching questions found
                  </p>
                  <p className="mt-1 text-sm text-[#584D63]">
                    Try another keyword or reset your filters to view all 9 answers.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('all');
                      setSearchQuery('');
                    }}
                    className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#4A146B] hover:bg-[#350C4F] rounded-lg transition-colors cursor-pointer"
                  >
                    Show All Questions
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

