'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PROCESS_STEPS } from '../data/insuranceData';

interface ProcessSectionProps {
  onStartQuote: () => void;
}

export function ProcessSection({ onStartQuote }: ProcessSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 py-16 lg:py-20 bg-white border-b border-[#E5D9EE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#CC141B] mb-2">
            Advisory Process · Plain-Language Comparison
          </p>
          <h2
            className="font-display font-extrabold text-[#4A146B] tracking-tight text-balance"
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }}
          >
            How It Works: 3 Simple Steps
          </h2>
          <p className="mt-3 text-base text-[#43394D] leading-relaxed">
            From your first WhatsApp message to policy issuance and future claims, every step is
            handled directly by your advisor.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 3 Clickable Editorial Step Selectors */}
          <div
            role="tablist"
            aria-label="Three-step insurance process"
            className="lg:col-span-5 flex flex-col gap-3"
          >
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A146B] ${
                    isActive
                      ? 'bg-[#F7F3FA] border-[#4A146B]'
                      : 'bg-white border-[#E5D9EE] hover:border-[#CBB4DF]'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums ${
                        isActive ? 'text-[#CC141B]' : 'text-[#584D63]'
                      }`}
                    >
                      {step.number}.
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-base font-bold ${
                          isActive ? 'text-[#CC141B]' : 'text-[#1E1626]'
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#43394D] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Interactive Deliverable & Client Experience View */}
          <div
            role="tabpanel"
            aria-label={`Step ${activeStep.number}: ${activeStep.title}`}
            className="lg:col-span-7 rounded-xl bg-[#FAF8FC] border border-[#DFD0EC] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5D9EE]">
                <div>
                  <p className="text-xs font-mono font-semibold text-[#CC141B] tabular-nums">
                    Step {activeStep.number} Deliverable
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#4A146B]">
                    {activeStep.deliverableTitle}
                  </h3>
                </div>
                <span className="text-xs font-medium text-[#584D63]">
                  {activeStep.deliverableSubtitle}
                </span>
              </div>

              <ul className="mt-5 space-y-3">
                {activeStep.deliverablePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#1E1626]">
                    <Check className="w-4 h-4 text-[#4A146B] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              {/* Contextual Interactive Stage Visualization */}
              <div className="mt-6 rounded-lg bg-white border border-[#E5D9EE] p-5">
                {activeIndex === 0 && (
                  <div>
                    <p className="text-xs font-semibold text-[#584D63] mb-3">
                      What you share in Step 01 (Takes under 2 minutes)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                      <div className="p-3 rounded-md bg-[#F7F3FA]">
                        <p className="text-xs font-semibold text-[#4A146B]">Team Size</p>
                        <p className="mt-1 text-xs text-[#43394D]">
                          Employees &amp; families for Mediclaim, GPA, GTL
                        </p>
                      </div>
                      <div className="p-3 rounded-md bg-[#F2F6FA]">
                        <p className="text-xs font-semibold text-[#0F4C81]">What You Move</p>
                        <p className="mt-1 text-xs text-[#43394D]">
                          Single shipment, open dispatches, or import/export
                        </p>
                      </div>
                      <div className="p-3 rounded-md bg-[#FDF4F4]">
                        <p className="text-xs font-semibold text-[#CC141B]">What You Store</p>
                        <p className="mt-1 text-xs text-[#43394D]">
                          Godown/factory location, building, stock, machinery
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeIndex === 1 && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <p className="text-xs font-semibold text-[#584D63]">
                        How Your WhatsApp Shortlist Is Structured
                      </p>
                      <span className="text-[11px] text-[#584D63]">
                        Illustrative layout · Real quotes from leading insurers
                      </span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-[#E5D9EE] text-[#584D63]">
                            <th className="py-2 pr-3 font-semibold">Shortlist Option</th>
                            <th className="py-2 px-3 font-semibold">Coverage Focus</th>
                            <th className="py-2 pl-3 font-semibold">Plain-Language Note</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#EFE7F5] text-[#1E1626]">
                          <tr>
                            <td className="py-2.5 pr-3 font-semibold text-[#4A146B] whitespace-nowrap">
                              Option 1 · Balanced
                            </td>
                            <td className="py-2.5 px-3">Core terms + broad network</td>
                            <td className="py-2.5 pl-3 text-[#43394D]">
                              Best all-round value &amp; smooth claim track record
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 font-semibold text-[#0F4C81] whitespace-nowrap">
                              Option 2 · Expanded
                            </td>
                            <td className="py-2.5 px-3">Includes GPA / GTL or add-ons</td>
                            <td className="py-2.5 pl-3 text-[#43394D]">
                              Stronger protection for wider risk or family benefits
                            </td>
                          </tr>
                          <tr>
                            <td className="py-2.5 pr-3 font-semibold text-[#CC141B] whitespace-nowrap">
                              Option 3 · Value
                            </td>
                            <td className="py-2.5 px-3">Essential protection, lean cost</td>
                            <td className="py-2.5 pl-3 text-[#43394D]">
                              Clear explanation of any sub-limits before you decide
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {activeIndex === 2 && (
                  <div>
                    <p className="text-xs font-semibold text-[#584D63] mb-3">
                      Direct Group Mediclaim Claim Path (No HR Runaround)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3.5 rounded-md bg-[#F7F3FA] border border-[#E5D9EE]">
                        <p className="font-mono font-semibold text-[#4A146B]">1. Employee Contacts Us</p>
                        <p className="mt-1 text-[#43394D]">
                          Employee messages advisor directly instead of chasing HR.
                        </p>
                      </div>
                      <div className="p-3.5 rounded-md bg-[#F7F3FA] border border-[#E5D9EE]">
                        <p className="font-mono font-semibold text-[#4A146B]">2. Document Guidance</p>
                        <p className="mt-1 text-[#43394D]">
                          We review bills, discharge summary, and submission steps.
                        </p>
                      </div>
                      <div className="p-3.5 rounded-md bg-[#FDF4F4] border border-[#F2CFD1]">
                        <p className="font-mono font-semibold text-[#CC141B]">3. Delay Follow-Up</p>
                        <p className="mt-1 text-[#43394D]">
                          We follow up with the insurer actively if a claim is delayed.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5D9EE] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#584D63] max-w-md">{activeStep.channelNote}</p>
              <button
                type="button"
                onClick={onStartQuote}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CC141B] hover:text-[#A80E14] whitespace-nowrap cursor-pointer"
              >
                <span>Start Step 01 Now</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

