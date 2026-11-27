'use client';

import { useState, type FormEvent } from 'react';
import { BRAND_CONTACT, COVERAGE_DATA, type CoverId } from '../data/insuranceData';
import {
  buildMailtoUrl,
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

const TEAM_SIZE_OPTIONS = [
  'Under 10 employees',
  '10–50 employees',
  '51–150 employees',
  '151–500 employees',
  '500+ employees',
];

export default function FormSection({ form, onChange }: FormSectionProps) {
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const briefText = formatWhatsAppBrief(form);
  const whatsAppHref = buildWhatsAppUrl(briefText);
  const mailtoHref = buildMailtoUrl(briefText, form.businessName);

  const updateField = <K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) => {
    const next = { ...form, [key]: value };
    onChange(next);
    if (submitted) setSubmitted(false);
    if (Object.keys(errors).length > 0) {
      setErrors(validateQuoteForm(next));
    }
  };

  const toggleCover = (coverId: CoverId) => {
    const coverDef = COVERAGE_DATA.find((c) => c.id === coverId);
    if (!coverDef) return;

    const exists = form.covers.includes(coverId);
    let nextCovers: CoverId[];
    let nextOptionIds: string[];

    if (exists) {
      const optionSet = new Set(coverDef.options.map((o) => o.id));
      nextCovers = form.covers.filter((id) => id !== coverId);
      nextOptionIds = form.selectedOptionIds.filter((id) => !optionSet.has(id));
    } else {
      const defaults = coverDef.options.filter((o) => o.defaultSelected).map((o) => o.id);
      const fallback = defaults.length > 0 ? defaults : [coverDef.options[0].id];
      nextCovers = [...form.covers, coverId];
      nextOptionIds = Array.from(new Set([...form.selectedOptionIds, ...fallback]));
    }

    const nextForm = { ...form, covers: nextCovers, selectedOptionIds: nextOptionIds };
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
      setSubmitted(true);
    }
  };

  return (
    <section id="apply-form" className={styles.formSection}>
      <div className={styles.container}>
        <div className={styles.formCard}>
          <div className={styles.badgeWrapper}>
            <span className={styles.formBadge}>Free Consultation on WhatsApp · No Spam Calls</span>
          </div>

          <h2 className={styles.title}>Get My Free Business Insurance Quote</h2>
          <p className={styles.subtitle}>
            Tell us about your team, shipments, or godown/factory. We compare leading insurers and send
            your shortlist directly on <strong>WhatsApp</strong>.
          </p>

          <div className={styles.directBar}>
            <a
              href={buildWhatsAppUrl(`Hello ${BRAND_CONTACT.brandName}, I would like a free business insurance quote.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.directWhatsapp}
            >
              WhatsApp: {BRAND_CONTACT.whatsappDisplay}
            </a>
            <span className={styles.barDivider}>|</span>
            <a href={`mailto:${BRAND_CONTACT.email}`} className={styles.directEmail}>
              Email: {BRAND_CONTACT.email}
            </a>
          </div>

          {submitted ? (
            <div className={styles.successBox} role="status" aria-live="polite">
              <div className={styles.successIcon}>✓</div>
              <h3 className={styles.successTitle}>Your Free Quote Request Is Ready</h3>
              <p className={styles.successText}>
                Thank you, <strong>{form.contactName}</strong> ({form.businessName}, {form.city}). Click
                below to send your details to your dedicated advisor on WhatsApp or Email.
              </p>

              <pre className={styles.briefBox}>{briefText}</pre>

              <div className={styles.successActions}>
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappBtn}
                >
                  Send on WhatsApp ({BRAND_CONTACT.whatsappDisplay}) →
                </a>
                <a href={mailtoHref} className={styles.emailBtn}>
                  Send via Email
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className={styles.editBtn}
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className={styles.form}>
              {/* Intent Radio Group */}
              <div className={styles.formGroup}>
                <label>Consultation Type *</label>
                <div className={styles.radioGroup}>
                  <label
                    className={`${styles.radioLabel} ${
                      form.intent === 'new_policy' ? styles.radioLabelActive : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="intent"
                      checked={form.intent === 'new_policy'}
                      onChange={() => updateField('intent', 'new_policy')}
                    />
                    <span>
                      <strong>New Quote</strong> – Compare Best Options
                    </span>
                  </label>
                  <label
                    className={`${styles.radioLabel} ${
                      form.intent === 'renewal_review' ? styles.radioLabelActive : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="intent"
                      checked={form.intent === 'renewal_review'}
                      onChange={() => updateField('intent', 'renewal_review')}
                    />
                    <span>
                      <strong>Renewal Review</strong> – Check Existing Policy
                    </span>
                  </label>
                </div>
              </div>

              {/* Cover Checkboxes */}
              <div className={styles.formGroup}>
                <label>Select Business Covers *</label>
                <div className={styles.coversGrid}>
                  {COVERAGE_DATA.map((cover) => {
                    const checked = form.covers.includes(cover.id);
                    return (
                      <label
                        key={cover.id}
                        className={`${styles.coverOption} ${checked ? styles.coverOptionActive : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCover(cover.id)}
                        />
                        <span>{cover.shortTitle}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.covers && <span className={styles.errorText}>{errors.covers}</span>}
              </div>

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="mr-name">Your Name *</label>
                  <input
                    id="mr-name"
                    name="name"
                    type="text"
                    value={form.contactName}
                    onChange={(e) => updateField('contactName', e.target.value)}
                    placeholder="Enter your full name"
                  />
                  {errors.contactName && <span className={styles.errorText}>{errors.contactName}</span>}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="mr-business">Business / Company Name *</label>
                  <input
                    id="mr-business"
                    name="businessName"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="e.g., Sharma Logistics Pvt Ltd"
                  />
                  {errors.businessName && <span className={styles.errorText}>{errors.businessName}</span>}
                </div>
              </div>

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="mr-phone">WhatsApp / Phone Number *</label>
                  <input
                    id="mr-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                  />
                  {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="mr-email">Business Email (optional if phone given)</label>
                  <input
                    id="mr-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@company.in"
                  />
                  {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                </div>
              </div>

              {errors.contactMethod && <span className={styles.errorText}>{errors.contactMethod}</span>}

              <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                  <label htmlFor="mr-city">City / Godown / Factory Location *</label>
                  <input
                    id="mr-city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g., Delhi NCR, Mumbai, Pune"
                  />
                  {errors.city && <span className={styles.errorText}>{errors.city}</span>}
                </div>

                {form.covers.includes('mediclaim') && (
                  <div className={styles.formGroup}>
                    <label htmlFor="mr-team-size">Team Size (Group Mediclaim)</label>
                    <select
                      id="mr-team-size"
                      name="teamSize"
                      value={form.teamSize}
                      onChange={(e) => updateField('teamSize', e.target.value)}
                    >
                      {TEAM_SIZE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="mr-notes">What You Move, Store, or Renewal Notes (Optional)</label>
                <textarea
                  id="mr-notes"
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Share team count, goods type, or current godown/factory requirements..."
                />
              </div>

              <div className={styles.consentContainer}>
                <span className={styles.consentBadge}>NO SPAM</span>
                <p className={styles.consentText}>
                  We contact you on <strong>WhatsApp about your request only</strong>, and we call only
                  if you ask us to. Advice, comparison and your shortlist are free.
                </p>
              </div>

              <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
                Get My Free Business Insurance Quote →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
