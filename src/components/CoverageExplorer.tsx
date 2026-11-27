'use client';

import { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { COVERAGE_DATA, type CoverId } from '../data/insuranceData';
import { buildProtectionBlueprint, type BlueprintSelection } from '../utils/quoteLogic';

interface CoverageExplorerProps {
  selection: BlueprintSelection;
  onSelectionChange: (next: BlueprintSelection) => void;
  onApplyBlueprintToQuote: () => void;
}

export function CoverageExplorer({
  selection,
  onSelectionChange,
  onApplyBlueprintToQuote,
}: CoverageExplorerProps) {
  const [focusedCoverId, setFocusedCoverId] = useState<CoverId>('mediclaim');

  const focusedCover =
    COVERAGE_DATA.find((item) => item.id === focusedCoverId) ?? COVERAGE_DATA[0];

  const blueprint = buildProtectionBlueprint(selection);
  const isFocusedIncluded = selection.covers.includes(focusedCover.id);

  const toggleCoverIncluded = (coverId: CoverId) => {
    const coverDef = COVERAGE_DATA.find((item) => item.id === coverId);
    if (!coverDef) return;

    const alreadySelected = selection.covers.includes(coverId);
    if (alreadySelected) {
      const optionIdsForCover = new Set(coverDef.options.map((opt) => opt.id));
      onSelectionChange({
        covers: selection.covers.filter((id) => id !== coverId),
        selectedOptionIds: selection.selectedOptionIds.filter((id) => !optionIdsForCover.has(id)),
      });
    } else {
      const defaults = coverDef.options
        .filter((opt) => opt.defaultSelected)
        .map((opt) => opt.id);
      const fallback = defaults.length > 0 ? defaults : [coverDef.options[0].id];
      onSelectionChange({
        covers: [...selection.covers, coverId],
        selectedOptionIds: Array.from(new Set([...selection.selectedOptionIds, ...fallback])),
      });
    }
  };

  const toggleOption = (coverId: CoverId, optionId: string) => {
    const isChecked = selection.selectedOptionIds.includes(optionId);
    const nextCovers = selection.covers.includes(coverId)
      ? selection.covers
      : [...selection.covers, coverId];

    if (isChecked) {
      const nextOptionIds = selection.selectedOptionIds.filter((id) => id !== optionId);
      const coverDef = COVERAGE_DATA.find((item) => item.id === coverId);
      const stillHasOptionForCover = coverDef?.options.some((opt) =>
        nextOptionIds.includes(opt.id)
      );
      onSelectionChange({
        covers: stillHasOptionForCover
          ? nextCovers
          : nextCovers.filter((id) => id !== coverId),
        selectedOptionIds: nextOptionIds,
      });
    } else {
      onSelectionChange({
        covers: nextCovers,
        selectedOptionIds: [...selection.selectedOptionIds, optionId],
      });
    }
  };

  return (
    <section
      id="coverage"
      className="scroll-mt-20 py-16 lg:py-20 bg-[#FAF8FC] border-b border-[#E5D9EE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#CC141B] mb-2">
            Coverage Scope · Interactive Risk Selector
          </p>
          <h2
            className="font-display font-extrabold text-[#4A146B] tracking-tight text-balance"
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }}
          >
            What We Cover for Your Business
          </h2>
          <p className="mt-3 text-base text-[#43394D] leading-relaxed">
            Three risks worry every business owner: the health of the team, the stock in the godown
            and the goods in transit. We help you cover all three in one place.
          </p>
        </div>

        {/* 3-Cover Interactive Overview Strip with Distinct Semantic Color Coding */}
        <div
          role="tablist"
          aria-label="Business insurance covers"
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {COVERAGE_DATA.map((cover) => {
            const isFocused = cover.id === focusedCoverId;
            const isSelected = selection.covers.includes(cover.id);

            return (
              <button
                key={cover.id}
                type="button"
                role="tab"
                aria-selected={isFocused}
                onClick={() => setFocusedCoverId(cover.id)}
                className={`text-left p-5 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A146B] ${
                  isFocused
                    ? 'bg-white border-[#4A146B] shadow-sm'
                    : 'bg-white/75 border-[#E5D9EE] hover:bg-white hover:border-[#CBB4DF]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="text-xs font-semibold tracking-tight"
                    style={{ color: cover.accentColor }}
                  >
                    {cover.riskTag}
                  </span>
                  <span className="text-xs font-medium text-[#584D63] tabular-nums">
                    {isSelected ? 'Included in Blueprint' : 'Not Selected'}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-bold text-[#1E1626]">
                  {cover.title}
                </h3>
                <p className="mt-1 text-sm text-[#584D63]">
                  Protects: <span className="font-medium text-[#1E1626]">{cover.riskProtected}</span>
                </p>

                <div
                  className="mt-4 h-1 w-full rounded-full transition-opacity"
                  style={{
                    backgroundColor: cover.accentColor,
                    opacity: isFocused ? 1 : 0.25,
                  }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Asymmetric Detail Inspector (7 cols) + Live Protection Blueprint (5 cols) */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Focused Cover Inspector */}
          <div
            role="tabpanel"
            aria-label={`${focusedCover.title} details`}
            className="lg:col-span-7 rounded-xl bg-white border border-[#DFD0EC] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#EFE7F5]">
                <div>
                  <p className="text-xs font-medium text-[#584D63]">
                    <span>{focusedCover.riskTag}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>Risk: {focusedCover.riskProtected}</span>
                  </p>
                  <h3
                    className="mt-1 font-display text-2xl font-bold tracking-tight"
                    style={{ color: focusedCover.accentColor }}
                  >
                    {focusedCover.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCoverIncluded(focusedCover.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A146B] ${
                    isFocusedIncluded
                      ? 'bg-[#4A146B] text-white border-[#4A146B] hover:bg-[#350C4F]'
                      : 'bg-white text-[#4A146B] border-[#4A146B] hover:bg-[#F7F3FA]'
                  }`}
                >
                  {isFocusedIncluded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Included in Quote</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Quote</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-5 text-base text-[#362D40] leading-relaxed">
                {focusedCover.summary}
              </p>

              {/* Verified PDF coverage highlights */}
              <div className="mt-5">
                <h4 className="text-xs font-semibold text-[#584D63] tracking-wide mb-3">
                  Key Coverage Points
                </h4>
                <ul className="space-y-2.5 text-sm text-[#1E1626]">
                  {focusedCover.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: focusedCover.accentColor }}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Interactive Sub-Policy & Add-on Checkboxes */}
              <div className="mt-7 pt-6 border-t border-[#EFE7F5]">
                <h4 className="text-sm font-bold text-[#1E1626] mb-1">
                  Customize Policy Modules for Your Shortlist
                </h4>
                <p className="text-xs text-[#584D63] mb-4">
                  Select the exact options or add-ons you want us to compare across insurers.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {focusedCover.options.map((option) => {
                    const checked = selection.selectedOptionIds.includes(option.id);
                    return (
                      <label
                        key={option.id}
                        className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                          checked
                            ? 'border-[#4A146B] bg-[#F7F3FA]'
                            : 'border-[#E5D9EE] bg-white hover:border-[#CBB4DF]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleOption(focusedCover.id, option.id)}
                          className="mt-0.5 h-4 w-4 rounded accent-[#4A146B] cursor-pointer shrink-0"
                        />
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-[#1E1626] leading-snug">
                            {option.label}
                          </span>
                          <span className="block text-xs text-[#584D63] mt-0.5 leading-snug">
                            {option.detail}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              className="mt-6 rounded-lg p-4 border text-sm"
              style={{
                backgroundColor: focusedCover.surfaceTint,
                borderColor: focusedCover.borderTint,
              }}
            >
              <span className="font-semibold text-[#1E1626]">Advisory &amp; Claim Note: </span>
              <span className="text-[#43394D]">{focusedCover.claimAdvantage}</span>
            </div>
          </div>

          {/* Live Protection Blueprint Summary */}
          <aside
            aria-label="Your protection blueprint"
            className="lg:col-span-5 rounded-xl bg-white border border-[#DFD0EC] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#EFE7F5]">
                <h3 className="font-display text-lg font-bold text-[#4A146B]">
                  Your Protection Blueprint
                </h3>
                <span className="font-mono text-sm font-semibold text-[#4A146B] tabular-nums">
                  {blueprint.risksCoveredCount} / {blueprint.totalCoreRisks} Risks
                </span>
              </div>

              {/* 3-segment visual color-coded progress bar */}
              <div className="mt-4">
                <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                  {COVERAGE_DATA.map((cover) => {
                    const active = selection.covers.includes(cover.id);
                    return (
                      <div
                        key={cover.id}
                        className="h-2 rounded-full"
                        style={{
                          backgroundColor: active ? cover.accentColor : '#ECE6F2',
                        }}
                      />
                    );
                  })}
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#1E1626]">
                  {blueprint.coverageReadinessLabel}
                </p>
              </div>

              {/* Selected covers list */}
              <div className="mt-6 space-y-4">
                {blueprint.selectedCovers.length > 0 ? (
                  blueprint.selectedCovers.map((item) => {
                    const meta = COVERAGE_DATA.find((c) => c.id === item.id);
                    return (
                      <div
                        key={item.id}
                        className="pb-4 border-b border-[#EFE7F5] last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p
                            className="font-display text-sm font-bold"
                            style={{ color: meta?.accentColor ?? '#4A146B' }}
                          >
                            {item.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => setFocusedCoverId(item.id)}
                            className="text-xs font-medium text-[#584D63] hover:text-[#4A146B] underline underline-offset-2 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-[#43394D] leading-relaxed">
                          {item.selectedOptions.join(' · ')}
                        </p>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-sm text-[#584D63] py-4">
                    No covers selected yet. Choose Group Mediclaim, Marine, or Fire on the left to
                    build your custom comparison shortlist.
                  </p>
                )}
              </div>

              {/* Quick-add missing core risks */}
              {blueprint.missingRisks.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#EFE7F5]">
                  <p className="text-xs font-semibold text-[#584D63] mb-2.5">
                    Also protect remaining business risks:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {COVERAGE_DATA.filter((c) => !selection.covers.includes(c.id)).map((cover) => (
                      <button
                        key={cover.id}
                        type="button"
                        onClick={() => {
                          toggleCoverIncluded(cover.id);
                          setFocusedCoverId(cover.id);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#4A146B] bg-[#F7F3FA] hover:bg-[#ECE2F5] border border-[#DFD0EC] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add {cover.shortTitle}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#EFE7F5]">
              <button
                type="button"
                onClick={onApplyBlueprintToQuote}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#CC141B] hover:bg-[#A80E14] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC141B]"
              >
                <span>Use This Selection in Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <p className="mt-2.5 text-xs text-center text-[#584D63]">
                Pre-fills your free WhatsApp quote request below.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

