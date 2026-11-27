'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, Pause, Play } from 'lucide-react';
import { BRAND_CONTACT, PROOF_METRICS, VSL_CHAPTERS } from '../data/insuranceData';
import { buildWhatsAppUrl } from '../utils/quoteLogic';

interface HeroSectionProps {
  onPrimaryCta: () => void;
  onExploreCoverage: () => void;
}

export function HeroSection({ onPrimaryCta, onExploreCoverage }: HeroSectionProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const activeChapter = VSL_CHAPTERS[activeChapterIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveChapterIdx((prev) => (prev + 1) % VSL_CHAPTERS.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const directWhatsAppHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONTACT.brandName}, I would like free advice on business insurance (Group Mediclaim, Marine, or Fire).`
  );

  return (
    <section id="top" className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[#E5D9EE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left column: Value Proposition & Primary CTA */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-sm font-semibold text-[#CC141B] tracking-tight mb-4">
                <span>{BRAND_CONTACT.brandName}</span>
                <span aria-hidden="true" className="mx-2 text-[#B8A5C9]">
                  ·
                </span>
                <span className="text-[#584D63] font-medium">Business Insurance Advisory</span>
              </p>

              <h1
                className="font-display font-extrabold text-[#4A146B] tracking-tight text-balance leading-[1.1]"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                Free, Honest Insurance Advice for Your Business: Group Mediclaim, Marine and Fire
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.65] text-[#43394D] max-w-[60ch]">
                Tell us about your business. We compare options from all leading insurers for your
                team, your stock and your godown or factory, and we stand by you at claim time. Free
                consultation on WhatsApp. No spam calls.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#EEE6F4]">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onPrimaryCta}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-semibold text-white bg-[#CC141B] hover:bg-[#A80E14] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC141B]"
                >
                  <span>Get My Free Business Insurance Quote</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onExploreCoverage}
                  className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#4A146B] bg-[#F7F3FA] hover:bg-[#EFE7F5] border border-[#DFD0EC] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A146B]"
                >
                  Explore 3 Core Covers
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#584D63]">
                <a
                  href={directWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#15803D] hover:underline underline-offset-4 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {BRAND_CONTACT.whatsappDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-[#C7B6D6]">
                  ·
                </span>
                <span className="whitespace-nowrap">No spam calls</span>
                <span aria-hidden="true" className="hidden sm:inline text-[#C7B6D6]">
                  ·
                </span>
                <span className="w-full sm:w-auto">Premiums set directly by the insurer</span>
              </div>
            </div>
          </div>

          {/* Right column: Interactive VSL Walkthrough Player (PDF VSL Video Slot) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 flex flex-col justify-between rounded-xl bg-[#2A0B3F] text-white border border-[#4A146B] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#E2D3EE] tracking-wide min-w-0">
                    <span className="whitespace-nowrap">Business Briefing</span>
                    <span aria-hidden="true" className="text-white/40">
                      ·
                    </span>
                    <span className="font-mono tabular-nums whitespace-nowrap">
                      {activeChapter.duration}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause advisory walkthrough' : 'Play advisory walkthrough'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Auto-Play</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Schematic visual diagram for current VSL chapter */}
                <div className="my-5 rounded-lg bg-[#391254] border border-white/10 p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#DFC8F2] mb-3">
                    <span>Chapter {activeChapter.index} of 03</span>
                    <span className="tabular-nums">{activeChapter.highlightMetric}</span>
                  </div>

                  {activeChapter.id === 'risks' && (
                    <div className="grid grid-cols-3 gap-2.5 my-3" aria-label="Three business risks diagram">
                      <div className="rounded-md bg-white/10 p-3 border border-white/15">
                        <div className="h-1.5 w-8 rounded-full bg-[#C084FC] mb-2" />
                        <p className="text-xs font-semibold text-white">Team Health</p>
                        <p className="text-[11px] text-[#E2D3EE] mt-0.5">Group Mediclaim</p>
                      </div>
                      <div className="rounded-md bg-white/10 p-3 border border-white/15">
                        <div className="h-1.5 w-8 rounded-full bg-[#60A5FA] mb-2" />
                        <p className="text-xs font-semibold text-white">Goods Transit</p>
                        <p className="text-[11px] text-[#E2D3EE] mt-0.5">Marine Cover</p>
                      </div>
                      <div className="rounded-md bg-white/10 p-3 border border-white/15">
                        <div className="h-1.5 w-8 rounded-full bg-[#F87171] mb-2" />
                        <p className="text-xs font-semibold text-white">Godown Stock</p>
                        <p className="text-[11px] text-[#E2D3EE] mt-0.5">Fire Cover</p>
                      </div>
                    </div>
                  )}

                  {activeChapter.id === 'shortlist' && (
                    <div className="space-y-2 my-3" aria-label="Multi-insurer shortlist diagram">
                      <div className="flex items-center justify-between rounded-md bg-white/10 px-3 py-2 text-xs">
                        <span className="text-[#E2D3EE]">Leading General, Health &amp; Life Insurers</span>
                        <span className="font-mono text-white font-semibold">Compared</span>
                      </div>
                      <div className="flex items-center justify-between rounded-md bg-[#CC141B]/90 px-3 py-2 text-xs">
                        <span className="font-semibold text-white">Best 2–3 Options on WhatsApp</span>
                        <span className="font-mono text-white">Plain Language</span>
                      </div>
                    </div>
                  )}

                  {activeChapter.id === 'claims' && (
                    <div className="flex items-center justify-between gap-2 my-3 text-center" aria-label="Direct claim support flow">
                      <div className="flex-1 rounded-md bg-white/10 p-2.5 border border-white/15">
                        <p className="text-xs font-semibold text-white">Employee</p>
                        <p className="text-[11px] text-[#E2D3EE]">Skips HR</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#DFC8F2] shrink-0" aria-hidden="true" />
                      <div className="flex-1 rounded-md bg-[#CC141B]/90 p-2.5">
                        <p className="text-xs font-semibold text-white">M R Advisor</p>
                        <p className="text-[11px] text-white/90">Direct Follow-up</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#DFC8F2] shrink-0" aria-hidden="true" />
                      <div className="flex-1 rounded-md bg-white/10 p-2.5 border border-white/15">
                        <p className="text-xs font-semibold text-white">Insurer</p>
                        <p className="text-[11px] text-[#E2D3EE]">Claim Tracked</p>
                      </div>
                    </div>
                  )}

                  <h2 className="font-display text-lg font-bold text-white leading-snug mt-3">
                    {activeChapter.headline}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#E7DCF0]">
                    {activeChapter.narration}
                  </p>
                  <p className="mt-3 pt-3 border-t border-white/15 text-xs font-medium text-white">
                    {activeChapter.keyInsight}
                  </p>
                </div>
              </div>

              {/* Chapter selector buttons */}
              <div>
                <div
                  role="tablist"
                  aria-label="Advisory walkthrough chapters"
                  className="grid grid-cols-3 gap-2"
                >
                  {VSL_CHAPTERS.map((chapter, index) => {
                    const isActive = index === activeChapterIdx;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setActiveChapterIdx(index);
                          setIsPlaying(false);
                        }}
                        className={`text-left px-3 py-2 rounded-md border text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                          isActive
                            ? 'bg-white text-[#2A0B3F] border-white font-semibold'
                            : 'bg-white/5 text-[#E2D3EE] border-white/15 hover:bg-white/15'
                        }`}
                      >
                        <span className="font-mono block opacity-75">{chapter.index}</span>
                        <span className="block truncate mt-0.5">
                          {chapter.id === 'risks'
                            ? '3 Risks'
                            : chapter.id === 'shortlist'
                            ? 'Shortlist'
                            : 'Claim Care'}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-[11px] text-[#C9B3DC]">
                  Interactive Summary · Video Walkthrough Slot (VSL)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column Proof Strip directly matching PDF metrics bar */}
        <div
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DFD0EC] rounded-xl overflow-hidden bg-[#F7F3FA] divide-y sm:divide-y-0 sm:divide-x divide-[#DFD0EC]"
          aria-label="Key advisory credentials"
        >
          {PROOF_METRICS.map((metric) => (
            <div key={metric.value} className="p-5 sm:p-6 bg-white">
              <p className="font-display text-2xl sm:text-[26px] font-extrabold text-[#4A146B] tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#1E1626]">{metric.label}</p>
              <p className="mt-1 text-xs text-[#584D63]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

