'use client';

import { useState, type FormEvent } from 'react';
import { FORM_COVER_OPTIONS, type CoverId } from '../data/insuranceData';
import {
  buildWhatsAppUrl,
  formatWhatsAppBrief,
  validateQuoteForm,
  type QuoteFormState,
  type QuoteValidationErrors,
} from '../utils/quoteLogic';
import styles from './FormSection.module.css';

interface FormSectionProps {
  form: QuoteFormState;
  onChange: (next: QuoteFormState) => void;
}

const TEAM_SIZE_OPTIONS = ['Under 10', '10–50', '51–150', '151–500', '500+'];

export default function FormSection({ form, onChange }: FormSectionProps) {
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField = <K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) => {
    const next = { ...form, [key]: value };
    onChange(next);
    if (submitted) setSubmitted(false);
    if (Object.keys(errors).length > 0) {
      setErrors(validateQuoteForm(next));
    }
  };

  const toggleCover = (coverId: CoverId) => {
    const exists = form.covers.includes(coverId);
    const nextCovers = exists
      ? form.covers.filter((id) => id !== coverId)
      : [...form.covers, coverId];

    const nextForm = { ...form, covers: nextCovers };
    onChange(nextForm);
    if (submitted) setSubmitted(false);
    if (Object.keys(errors).length > 0) {
      setErrors(validateQuoteForm(nextForm));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateQuoteForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      const brief = formatWhatsAppBrief(form);
      const url = buildWhatsAppUrl(brief);
      window.open(url, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
    }
  };

  const briefText = formatWhatsAppBrief(form);
  const whatsAppHref = buildWhatsAppUrl(briefText);

  return (
    <section id="quote" className={`section ${styles.formSection}`}>
      <div className={styles.container}>
        <div className={styles.formCard}>
          <div className="text-center">
            <div className="section-kicker">Expert advice · No spam calls</div>
            <h2 className={styles.title}>Get My Free Business Insurance Quote</h2>
            <p className={styles.subtitle}>
              Tell us about your team, shipments or premises. We will send your shortlist directly on
              WhatsApp.
            </p>
          </div>

          {submitted && (
            <div className={styles.successBox} role="status" aria-live="polite">
              <p className={styles.successText}>
                WhatsApp opened with your request brief. If it did not open automatically, click
                below:
              </p>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappBtn}
              >
                Open WhatsApp with Your Brief →
              </a>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <div className={styles.formGroup}>
              <label>Consultation type *</label>
              <div className={styles.opts}>
                <label
                  className={`${styles.optLabel} ${
                    form.intent === 'New quote' ? styles.optLabelActive : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="type"
                    value="New quote"
                    checked={form.intent === 'New quote'}
                    onChange={() => updateField('intent', 'New quote')}
                  />
                  <span>New Quote</span>
                </label>
                <label
                  className={`${styles.optLabel} ${
                    form.intent === 'Renewal review' ? styles.optLabelActive : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="type"
                    value="Renewal review"
                    checked={form.intent === 'Renewal review'}
                    onChange={() => updateField('intent', 'Renewal review')}
                  />
                  <span>Renewal Review</span>
                </label>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Select business covers *</label>
              <div className={styles.opts}>
                {FORM_COVER_OPTIONS.map((cover) => {
                  const checked = form.covers.includes(cover.id);
                  return (
                    <label
                      key={cover.id}
                      className={`${styles.optLabel} ${checked ? styles.optLabelActive : ''}`}
                    >
                      <input
                        type="checkbox"
                        name="cov"
                        value={cover.label}
                        checked={checked}
                        onChange={() => toggleCover(cover.id)}
                      />
                      <span>{cover.label}</span>
                    </label>
                  );
                })}
              </div>
              {errors.covers && <span className={styles.errorText}>{errors.covers}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="nm">Your name *</label>
              <input
                id="nm"
                type="text"
                value={form.contactName}
                onChange={(e) => updateField('contactName', e.target.value)}
                placeholder="Enter your full name"
                className={errors.contactName ? styles.inputError : ''}
              />
              {errors.contactName && <span className={styles.errorText}>{errors.contactName}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="co">Business / company name *</label>
              <input
                id="co"
                type="text"
                value={form.businessName}
                onChange={(e) => updateField('businessName', e.target.value)}
                placeholder="e.g., Sharma Logistics Pvt Ltd"
                className={errors.businessName ? styles.inputError : ''}
              />
              {errors.businessName && (
                <span className={styles.errorText}>{errors.businessName}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ph">WhatsApp / phone number *</label>
              <input
                id="ph"
                type="tel"
                inputMode="numeric"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder="10-digit mobile number"
                className={errors.phone ? styles.inputError : ''}
              />
              {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ct">City / godown / factory location *</label>
              <input
                id="ct"
                type="text"
                value={form.city}
                onChange={(e) => updateField('city', e.target.value)}
                placeholder="e.g., Delhi NCR, Mumbai, Pune"
                className={errors.city ? styles.inputError : ''}
              />
              {errors.city && <span className={styles.errorText}>{errors.city}</span>}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="tm">Team size (for Group Mediclaim)</label>
              <select
                id="tm"
                value={form.teamSize}
                onChange={(e) => updateField('teamSize', e.target.value)}
              >
                <option value="">Select</option>
                {TEAM_SIZE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="nt">Notes (optional)</label>
              <textarea
                id="nt"
                rows={3}
                value={form.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Team count, goods type, or current policy and renewal date"
              />
            </div>

            <div className={styles.consentContainer}>
              <input
                type="checkbox"
                id="cn"
                checked={form.consent}
                onChange={(e) => updateField('consent', e.target.checked)}
              />
              <label htmlFor="cn" className={styles.consentLabel}>
                I agree to be contacted on WhatsApp about this request and to the{' '}
                <a href="#privacy" className={styles.privacyLink}>
                  Privacy Policy
                </a>
                . Calls only if I ask for one.
              </label>
            </div>
            {errors.consent && <span className={styles.errorText}>{errors.consent}</span>}

            <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
              Send on WhatsApp →
            </button>

            <p className={styles.helperNote}>
              This opens WhatsApp with your details filled in. Nothing is sent until you press Send
              there.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
