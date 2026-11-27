'use client';

import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { CoverageExplorer } from '../components/CoverageExplorer';
import { ProcessSection } from '../components/ProcessSection';
import { WhyAndProofSection } from '../components/WhyAndProofSection';
import { QuoteBuilderSection } from '../components/QuoteBuilderSection';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import {
  createInitialQuoteForm,
  INITIAL_BLUEPRINT_SELECTION,
  type BlueprintSelection,
  type QuoteFormState,
} from '../utils/quoteLogic';

export default function Home() {
  const [blueprintSelection, setBlueprintSelection] = useState<BlueprintSelection>(
    INITIAL_BLUEPRINT_SELECTION
  );
  const [quoteForm, setQuoteForm] = useState<QuoteFormState>(() =>
    createInitialQuoteForm(INITIAL_BLUEPRINT_SELECTION)
  );

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBlueprintChange = (next: BlueprintSelection) => {
    setBlueprintSelection(next);
    setQuoteForm((prev) => ({
      ...prev,
      covers: [...next.covers],
      selectedOptionIds: [...next.selectedOptionIds],
    }));
  };

  const handleQuoteFormChange = (next: QuoteFormState) => {
    setQuoteForm(next);
    setBlueprintSelection({
      covers: [...next.covers],
      selectedOptionIds: [...next.selectedOptionIds],
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E1626]">
      <Navbar onQuoteClick={() => scrollToSection('quote')} />

      <main className="flex-1">
        <HeroSection
          onPrimaryCta={() => scrollToSection('quote')}
          onExploreCoverage={() => scrollToSection('coverage')}
        />

        <CoverageExplorer
          selection={blueprintSelection}
          onSelectionChange={handleBlueprintChange}
          onApplyBlueprintToQuote={() => scrollToSection('quote')}
        />

        <ProcessSection onStartQuote={() => scrollToSection('quote')} />

        <WhyAndProofSection />

        <QuoteBuilderSection form={quoteForm} onChange={handleQuoteFormChange} />

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}

