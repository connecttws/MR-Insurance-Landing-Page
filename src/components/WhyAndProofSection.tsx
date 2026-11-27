'use client';

import { useState } from 'react';
import {
  DIFFERENTIATORS,
  INSURER_CATEGORIES,
  TESTIMONIALS,
} from '../data/insuranceData';

type WhyViewMode = 'pillars' | 'compare';

export function WhyAndProofSection() {
  const [viewMode, setViewMode] = useState<WhyViewMode>('pillars');

  return (
    <section
      id="why-us"
      className="scroll-mt-20 py-16 lg:py-20 bg-[#FAF8FC] border-b border-[#E5D9EE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Part 1: Why M R Insurance Solutions? */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#CC141B] mb-2">
              Direct Advisory · 17 Years Corporate Track Record
            </p>
            <h2
              className="font-display font-extrabold text-[#4A146B] tracking-tight text-balance"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }}
            >
              Why M R Insurance Solutions?
            </h2>
            <p className="mt-2 text-base italic text-[#584D63]">
              Built differently. Backed by 17 years of experience.
            </p>
          </div>

          {/* Interactive view switcher: 5 Pillars vs Side-by-Side Comparison */}
          <div
            role="tablist"
            aria-label="Advisory advantage view"
            className="inline-flex items-center p-1 bg-white border border-[#DFD0EC] rounded-lg self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'pillars'}
              onClick={() => setViewMode('pillars')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer ${
                viewMode === 'pillars'
                  ? 'bg-[#4A146B] text-white'
                  : 'text-[#584D63] hover:text-[#4A146B]'
              }`}
            >
              5 Advisory Pillars
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'compare'}
              onClick={() => setViewMode('compare')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer ${
                viewMode === 'compare'
                  ? 'bg-[#4A146B] text-white'
                  : 'text-[#584D63] hover:text-[#4A146B]'
              }`}
            >
              Advisor vs. Call Center
            </button>
          </div>
        </div>

        {viewMode === 'pillars' ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-6 gap-4">
            {DIFFERENTIATORS.map((item, idx) => {
              // Asymmetric bento span: first 2 marquee differentiators span 3 cols each, remaining 3 span 2 cols each
              const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              return (
                <article
                  key={item.id}
                  className={`${spanClass} rounded-xl bg-white border border-[#E5D9EE] p-6 flex flex-col justify-between`}
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#584D63] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#CC141B] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#43394D] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-xl bg-white border border-[#DFD0EC] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F3FA] border-b border-[#DFD0EC] text-xs font-semibold text-[#4A146B]">
                    <th className="py-3.5 px-5 w-1/4">What Matters to Your Business</th>
                    <th className="py-3.5 px-5 w-3/8 text-[#4A146B]">M R Insurance Solutions</th>
                    <th className="py-3.5 px-5 w-3/8 text-[#584D63]">Typical Call-Center Portal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE7F5] text-sm">
                  {DIFFERENTIATORS.map((item) => (
                    <tr key={item.id}>
                      <td className="py-4 px-5 font-display font-bold text-[#1E1626] align-top">
                        {item.title}
                      </td>
                      <td className="py-4 px-5 text-[#1E1626] bg-[#FAF7FC] align-top font-medium">
                        {item.mrApproach}
                      </td>
                      <td className="py-4 px-5 text-[#584D63] align-top">
                        {item.typicalPortal}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Part 2: Claim-to-Proof Adjacency — What Our Clients Say */}
        <div className="mt-16 pt-14 border-t border-[#E5D9EE]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#CC141B] mb-2">
              Verified Client Experiences
            </p>
            <h2
              className="font-display font-extrabold text-[#4A146B] tracking-tight"
              style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.15rem)' }}
            >
              What Our Clients Say
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.id}
                className="rounded-xl bg-white border border-[#E5D9EE] p-6 flex flex-col justify-between"
              >
                <blockquote className="text-sm sm:text-[15px] leading-[1.65] text-[#2D2337]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 pt-4 border-t border-[#EFE7F5]">
                  <p className="font-display text-sm font-bold text-[#4A146B]">{t.author}</p>
                  <p className="mt-0.5 text-xs text-[#584D63]">{t.context}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Part 3: Partnered with Leading Insurers */}
        <div className="mt-16 pt-14 border-t border-[#E5D9EE]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-[#CC141B] mb-2">Unbiased Comparison</p>
              <h2 className="font-display text-2xl font-extrabold text-[#4A146B] tracking-tight">
                Partnered with Leading Insurers
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#43394D] leading-relaxed">
                We work with leading general, health and life insurers, so you can compare real
                options and choose the policy that fits your business.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {INSURER_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl bg-white border border-[#E5D9EE] p-5"
                >
                  <p className="text-xs font-semibold text-[#CC141B]">{category.covers}</p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#4A146B]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#43394D]">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

