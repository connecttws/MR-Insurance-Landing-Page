'use client';

import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT, COVERAGE_DATA, type CoverId } from '../data/insuranceData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatWhatsAppBrief,
  validateQuoteForm,
  type QuoteFormState,
  type QuoteValidationErrors,
} from '../utils/quoteLogic';

interface QuoteBuilderSectionProps {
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

export function QuoteBuilderSection({ form, onChange }: QuoteBuilderSectionProps) {
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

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
    const coverDef = COVERAGE_DATA.find((item) => item.id === coverId);
    if (!coverDef) return;

    const exists = form.covers.includes(coverId);
    let nextCovers: CoverId[];
    let nextOptionIds: string[];

    if (exists) {
      const optionSet = new Set(coverDef.options.map((opt) => opt.id));
      nextCovers = form.covers.filter((id) => id !== coverId);
      nextOptionIds = form.selectedOptionIds.filter((id) => !optionSet.has(id));
    } else {
      const defaults = coverDef.options.filter((opt) => opt.defaultSelected).map((opt) => opt.id);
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateQuoteForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const handleCopyBrief = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(briefText);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="quote"
      className="scroll-mt-20 py-16 lg:py-20 bg-white border-b border-[#E5D9EE]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#CC141B] mb-2">
            Free Consultation · Direct on WhatsApp
          </p>
          <h2
            className="font-display font-extrabold text-[#4A146B] tracking-tight text-balance"
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)' }}
          >
            Get My Free Business Insurance Quote
          </h2>
          <p className="mt-3 text-base text-[#43394D] leading-relaxed">
            Tell us about your team, shipments, or facility—or request an honest renewal review of
            your existing policy. We contact you on WhatsApp about your request only.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Validated Quote & Renewal Review Form */}
          <div className="lg:col-span-7 rounded-xl bg-[#FAF8FC] border border-[#DFD0EC] p-6 sm:p-8">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="space-y-6"
              >
                <div className="pb-5 border-b border-[#DFD0EC]">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Quote Brief Ready to Send</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#4A146B]">
                    Your Business Insurance Request Is Prepared
                  </h3>
                  <p className="mt-2 text-sm text-[#43394D] leading-relaxed">
                    Thank you, <span className="font-semibold text-[#1E1626]">{form.contactName}</span>.
                    Send your prepared summary directly to your advisor on WhatsApp or email below.
                    We will reply with 2–3 plain-language options—zero spam calls.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold text-[#584D63]">Business &amp; Location</p>
                    <p className="mt-1 font-semibold text-[#1E1626]">
                      {form.businessName} · {form.city}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#584D63]">Consultation Type</p>
                    <p className="mt-1 font-semibold text-[#1E1626]">
                      {form.intent === 'renewal_review'
                        ? 'Existing Policy Renewal Review'
                        : 'New Business Insurance Quote'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send on WhatsApp ({BRAND_CONTACT.whatsappDisplay})</span>
                  </a>

                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#4A146B] bg-white hover:bg-[#F7F3FA] border border-[#4A146B] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-3 text-sm font-semibold text-[#584D63] hover:text-[#4A146B] underline underline-offset-4 cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Consultation Intent Switcher */}
                <div>
                  <span className="block text-sm font-semibold text-[#1E1626] mb-2">
                    1. How can we help?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => updateField('intent', 'new_policy')}
                      className={`px-4 py-3 text-sm font-semibold rounded-lg border text-left transition-colors cursor-pointer ${
                        form.intent === 'new_policy'
                          ? 'bg-[#4A146B] text-white border-[#4A146B]'
                          : 'bg-white text-[#1E1626] border-[#DFD0EC] hover:border-[#4A146B]'
                      }`}
                    >
                      New Business Insurance Quote
                    </button>
                    <button
                      type="button"
                      onClick={() => updateField('intent', 'renewal_review')}
                      className={`px-4 py-3 text-sm font-semibold rounded-lg border text-left transition-colors cursor-pointer ${
                        form.intent === 'renewal_review'
                          ? 'bg-[#4A146B] text-white border-[#4A146B]'
                          : 'bg-white text-[#1E1626] border-[#DFD0EC] hover:border-[#4A146B]'
                      }`}
                    >
                      Review Existing Policy Renewal
                    </button>
                  </div>
                </div>

                {/* Multi-select Covers */}
                <fieldset>
                  <legend className="text-sm font-semibold text-[#1E1626] mb-2">
                    2. Select Covers to Compare
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {COVERAGE_DATA.map((cover) => {
                      const active = form.covers.includes(cover.id);
                      return (
                        <label
                          key={cover.id}
                          className={`flex items-center gap-2.5 p-3 rounded-lg border cursor-pointer transition-colors ${
                            active
                              ? 'bg-white border-[#4A146B]'
                              : 'bg-white/70 border-[#DFD0EC] hover:border-[#BFA4D6]'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={active}
                            onChange={() => toggleCover(cover.id)}
                            className="h-4 w-4 accent-[#4A146B] cursor-pointer shrink-0"
                          />
                          <span className="text-sm font-semibold text-[#1E1626] truncate">
                            {cover.shortTitle}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.covers && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-[#CC141B]">
                      {errors.covers}
                    </p>
                  )}
                </fieldset>

                {/* Business Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-contact-name"
                      className="block text-sm font-semibold text-[#1E1626] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="quote-contact-name"
                      name="name"
                      type="text"
                      value={form.contactName}
                      onChange={(e) => updateField('contactName', e.target.value)}
                      placeholder="e.g., Rajesh Kulkarni"
                      aria-invalid={Boolean(errors.contactName)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] placeholder:text-[#8E7FA0] focus:outline-none focus:border-[#4A146B]"
                    />
                    {errors.contactName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#CC141B]">
                        {errors.contactName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-business-name"
                      className="block text-sm font-semibold text-[#1E1626] mb-1.5"
                    >
                      Business / Company Name *
                    </label>
                    <input
                      id="quote-business-name"
                      name="businessName"
                      type="text"
                      value={form.businessName}
                      onChange={(e) => updateField('businessName', e.target.value)}
                      placeholder="e.g., Kulkarni Logistics Pvt Ltd"
                      aria-invalid={Boolean(errors.businessName)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] placeholder:text-[#8E7FA0] focus:outline-none focus:border-[#4A146B]"
                    />
                    {errors.businessName && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#CC141B]">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-city"
                      className="block text-sm font-semibold text-[#1E1626] mb-1.5"
                    >
                      City / Godown / Factory Location *
                    </label>
                    <input
                      id="quote-city"
                      name="city"
                      type="text"
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      placeholder="e.g., Delhi NCR / Bhiwandi / Pune"
                      aria-invalid={Boolean(errors.city)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] placeholder:text-[#8E7FA0] focus:outline-none focus:border-[#4A146B]"
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#CC141B]">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {form.covers.includes('mediclaim') && (
                    <div>
                      <label
                        htmlFor="quote-team-size"
                        className="block text-sm font-semibold text-[#1E1626] mb-1.5"
                      >
                        Team Size (for Group Mediclaim)
                      </label>
                      <select
                        id="quote-team-size"
                        name="teamSize"
                        value={form.teamSize}
                        onChange={(e) => updateField('teamSize', e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] focus:outline-none focus:border-[#4A146B]"
                      >
                        {TEAM_SIZE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-[#1E1626] mb-1.5"
                    >
                      WhatsApp Phone Number *
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="e.g., 98765 43210"
                      aria-invalid={Boolean(errors.phone || errors.contactMethod)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] placeholder:font-sans placeholder:text-[#8E7FA0] focus:outline-none focus:border-[#4A146B]"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#CC141B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-semibold text-[#1E1626] mb-1.5"
                    >
                      Business Email (optional if phone given)
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@company.in"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] placeholder:text-[#8E7FA0] focus:outline-none focus:border-[#4A146B]"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#CC141B]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {errors.contactMethod && (
                  <p role="alert" className="text-xs font-medium text-[#CC141B]">
                    {errors.contactMethod}
                  </p>
                )}

                {/* Contact Preference */}
                <div>
                  <span className="block text-sm font-semibold text-[#1E1626] mb-2">
                    Preferred Contact Method
                  </span>
                  <div className="flex flex-wrap gap-3">
                    <label className="inline-flex items-center gap-2 text-sm text-[#1E1626] cursor-pointer">
                      <input
                        type="radio"
                        name="contactPreference"
                        checked={form.contactPreference === 'whatsapp_only'}
                        onChange={() => updateField('contactPreference', 'whatsapp_only')}
                        className="accent-[#4A146B]"
                      />
                      <span>WhatsApp only (no unsolicited calls)</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-sm text-[#1E1626] cursor-pointer">
                      <input
                        type="radio"
                        name="contactPreference"
                        checked={form.contactPreference === 'scheduled_call'}
                        onChange={() => updateField('contactPreference', 'scheduled_call')}
                        className="accent-[#4A146B]"
                      />
                      <span>Request a quick advisor call</span>
                    </label>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-sm font-semibold text-[#1E1626] mb-1.5"
                  >
                    What You Move, Store, or Current Renewal Notes (optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="e.g., Regular inter-state textile dispatches, godown stock value, or current Mediclaim renewal next month..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D8C8E6] rounded-lg text-[#1E1626] placeholder:text-[#8E7FA0] focus:outline-none focus:border-[#4A146B]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#CC141B] hover:bg-[#A80E14] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CC141B]"
                  >
                    Prepare My Free Quote Request
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Live WhatsApp Brief Preview & Direct Contact Card */}
          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-xl bg-white border border-[#DFD0EC] p-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFE7F5]">
                <h3 className="font-display text-base font-bold text-[#4A146B]">
                  Live WhatsApp Brief Preview
                </h3>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#4A146B] bg-[#F7F3FA] hover:bg-[#ECE2F5] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>

              <pre
                data-testid="whatsapp-brief-preview"
                className="mt-4 p-4 rounded-lg bg-[#FAF8FC] border border-[#EFE7F5] text-xs leading-relaxed font-mono text-[#2A2034] whitespace-pre-wrap break-words"
              >
                {briefText}
              </pre>

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    submitted
                      ? 'text-[#15803D] bg-white border border-[#15803D] hover:bg-[#F0FDF4]'
                      : 'text-white bg-[#15803D] hover:bg-[#166534]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open in WhatsApp · {BRAND_CONTACT.whatsappDisplay}</span>
                </a>
                <a
                  href={mailtoHref}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#4A146B] bg-[#F7F3FA] hover:bg-[#ECE2F5] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Email {BRAND_CONTACT.email}</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl bg-[#F7F3FA] border border-[#DFD0EC] p-5 text-xs text-[#43394D] space-y-2 leading-relaxed">
              <p className="font-semibold text-[#4A146B]">Our Honest Advice Commitment</p>
              <p>
                Advice, comparison, and your shortlist are completely free. You pay only the
                insurer&apos;s premium if you decide to buy.
              </p>
              <p>
                Already insured? We tell you honestly whether your current cover is enough—and we
                never ask you to cancel an existing policy before the new one is issued.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

