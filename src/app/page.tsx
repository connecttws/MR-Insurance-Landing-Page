'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import WhatWeCover from '../components/WhatWeCover';
import Process from '../components/Process';
import WhyChoose from '../components/WhyChoose';
import Testimonials from '../components/Testimonials';
import AboutPartners from '../components/AboutPartners';
import FormSection from '../components/FormSection';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import { COVERAGE_DATA, type CoverId } from '../data/insuranceData';
import {
  createInitialQuoteForm,
  INITIAL_BLUEPRINT_SELECTION,
  type QuoteFormState,
} from '../utils/quoteLogic';

export default function Home() {
  const [quoteForm, setQuoteForm] = useState<QuoteFormState>(() =>
    createInitialQuoteForm(INITIAL_BLUEPRINT_SELECTION)
  );

  const scrollToForm = () => {
    const el = document.getElementById('apply-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleCover = (coverId: CoverId) => {
    const coverDef = COVERAGE_DATA.find((c) => c.id === coverId);
    if (!coverDef) return;

    setQuoteForm((prev) => {
      const exists = prev.covers.includes(coverId);
      if (exists) {
        const optionSet = new Set(coverDef.options.map((o) => o.id));
        return {
          ...prev,
          covers: prev.covers.filter((id) => id !== coverId),
          selectedOptionIds: prev.selectedOptionIds.filter((id) => !optionSet.has(id)),
        };
      }
      const defaults = coverDef.options.filter((o) => o.defaultSelected).map((o) => o.id);
      const fallback = defaults.length > 0 ? defaults : [coverDef.options[0].id];
      return {
        ...prev,
        covers: [...prev.covers, coverId],
        selectedOptionIds: Array.from(new Set([...prev.selectedOptionIds, ...fallback])),
      };
    });
  };

  return (
    <main>
      <Header onQuoteClick={scrollToForm} />
      <Hero onOpenModal={scrollToForm} />
      <WhatWeCover
        selectedCovers={quoteForm.covers}
        onToggleCover={handleToggleCover}
        onQuoteClick={scrollToForm}
      />
      <Process onOpenModal={scrollToForm} />
      <WhyChoose />
      <Testimonials />
      <AboutPartners onOpenModal={scrollToForm} />
      <FormSection form={quoteForm} onChange={setQuoteForm} />
      <FAQ />
      <Footer />
    </main>
  );
}
