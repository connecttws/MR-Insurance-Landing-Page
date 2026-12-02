'use client';

import { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import RiskStrip from '../components/RiskStrip';
import WhatWeCover from '../components/WhatWeCover';
import HrTeams from '../components/HrTeams';
import Process from '../components/Process';
import GettingStarted from '../components/GettingStarted';
import Testimonials from '../components/Testimonials';
import FormSection from '../components/FormSection';
import FAQ from '../components/FAQ';
import ProductsSection from '../components/ProductsSection';
import LegalSection from '../components/LegalSection';
import Footer from '../components/Footer';
import { type CoverId } from '../data/insuranceData';
import { createInitialQuoteForm, type QuoteFormState } from '../utils/quoteLogic';

export default function Home() {
  const [quoteForm, setQuoteForm] = useState<QuoteFormState>(() => createInitialQuoteForm());

  const scrollToForm = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleCover = (coverId: CoverId) => {
    setQuoteForm((prev) => {
      const exists = prev.covers.includes(coverId);
      return {
        ...prev,
        covers: exists
          ? prev.covers.filter((id) => id !== coverId)
          : [...prev.covers, coverId],
      };
    });
  };

  return (
    <main>
      <Header onQuoteClick={scrollToForm} />
      <Hero onOpenModal={scrollToForm} />
      <RiskStrip />
      <WhatWeCover
        selectedCovers={quoteForm.covers}
        onToggleCover={handleToggleCover}
        onQuoteClick={scrollToForm}
      />
      <HrTeams />
      <Process />
      <GettingStarted />
      <Testimonials />
      <FormSection form={quoteForm} onChange={setQuoteForm} />
      <FAQ />
      <ProductsSection onQuoteClick={scrollToForm} />
      <LegalSection />
      <Footer />
    </main>
  );
}
