import {
  BRAND_CONTACT,
  COVERAGE_DATA,
  type CoverId,
  type FaqCategory,
  type FaqItem,
} from '../data/insuranceData';

export type ConsultationIntent = 'new_policy' | 'renewal_review';
export type ContactPreference = 'whatsapp_only' | 'scheduled_call';

export interface BlueprintSelection {
  covers: CoverId[];
  selectedOptionIds: string[];
}

export interface BlueprintSummary {
  risksCoveredCount: number;
  totalCoreRisks: number;
  coverageReadinessLabel: string;
  selectedCovers: Array<{
    id: CoverId;
    title: string;
    riskProtected: string;
    selectedOptions: string[];
  }>;
  missingRisks: string[];
}

export interface QuoteFormState {
  intent: ConsultationIntent;
  covers: CoverId[];
  selectedOptionIds: string[];
  contactName: string;
  businessName: string;
  city: string;
  teamSize: string;
  phone: string;
  email: string;
  contactPreference: ContactPreference;
  notes: string;
}

export interface QuoteValidationErrors {
  contactName?: string;
  businessName?: string;
  city?: string;
  contactMethod?: string;
  phone?: string;
  email?: string;
  covers?: string;
}

export const INITIAL_BLUEPRINT_SELECTION: BlueprintSelection = {
  covers: ['mediclaim'],
  selectedOptionIds: ['gmc-base'],
};

export function createInitialQuoteForm(selection?: BlueprintSelection): QuoteFormState {
  const active = selection ?? INITIAL_BLUEPRINT_SELECTION;
  return {
    intent: 'new_policy',
    covers: [...active.covers],
    selectedOptionIds: [...active.selectedOptionIds],
    contactName: '',
    businessName: '',
    city: '',
    teamSize: '10–50 employees',
    phone: '',
    email: '',
    contactPreference: 'whatsapp_only',
    notes: '',
  };
}

export function buildProtectionBlueprint(selection: BlueprintSelection): BlueprintSummary {
  const uniqueCovers = Array.from(new Set(selection.covers));
  const selectedCovers = COVERAGE_DATA.filter((cover) => uniqueCovers.includes(cover.id)).map(
    (cover) => {
      const matchedOptions = cover.options
        .filter((opt) => selection.selectedOptionIds.includes(opt.id))
        .map((opt) => opt.label);

      return {
        id: cover.id,
        title: cover.title,
        riskProtected: cover.riskProtected,
        selectedOptions:
          matchedOptions.length > 0 ? matchedOptions : [cover.options[0]?.label ?? cover.title],
      };
    }
  );

  const missingRisks = COVERAGE_DATA.filter((cover) => !uniqueCovers.includes(cover.id)).map(
    (cover) => `${cover.shortTitle} (${cover.riskProtected})`
  );

  const count = selectedCovers.length;
  let coverageReadinessLabel = 'Select at least 1 risk area to build your shortlist';
  if (count === 1) {
    coverageReadinessLabel = '1 of 3 core business risks selected';
  } else if (count === 2) {
    coverageReadinessLabel = '2 of 3 core business risks selected';
  } else if (count === 3) {
    coverageReadinessLabel = 'Complete 3-risk protection selected';
  }

  return {
    risksCoveredCount: count,
    totalCoreRisks: COVERAGE_DATA.length,
    coverageReadinessLabel,
    selectedCovers,
    missingRisks,
  };
}

export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function isValidPhone(raw: string): boolean {
  const digits = normalizePhoneDigits(raw);
  return digits.length >= 10 && digits.length <= 13;
}

export function isValidEmail(raw: string): boolean {
  const trimmed = raw.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateQuoteForm(form: QuoteFormState): QuoteValidationErrors {
  const errors: QuoteValidationErrors = {};

  if (!form.contactName.trim() || form.contactName.trim().length < 2) {
    errors.contactName = 'Please enter your name.';
  }

  if (!form.businessName.trim() || form.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your company or business name.';
  }

  if (!form.city.trim()) {
    errors.city = 'Please enter your city or facility location.';
  }

  if (form.covers.length === 0) {
    errors.covers = 'Select at least one business insurance cover.';
  }

  const hasPhone = form.phone.trim().length > 0;
  const hasEmail = form.email.trim().length > 0;

  if (!hasPhone && !hasEmail) {
    errors.contactMethod = 'Provide a WhatsApp phone number or email address so we can send your shortlist.';
  }

  if (hasPhone && !isValidPhone(form.phone)) {
    errors.phone = 'Enter a valid 10-digit WhatsApp or mobile number.';
  }

  if (hasEmail && !isValidEmail(form.email)) {
    errors.email = 'Enter a valid business email address.';
  }

  return errors;
}

export function formatWhatsAppBrief(form: QuoteFormState): string {
  const blueprint = buildProtectionBlueprint({
    covers: form.covers,
    selectedOptionIds: form.selectedOptionIds,
  });

  const intentText =
    form.intent === 'renewal_review'
      ? 'Existing Policy Renewal Review'
      : 'New Business Insurance Quote';

  const preferenceText =
    form.contactPreference === 'whatsapp_only'
      ? 'WhatsApp only (no unsolicited calls)'
      : 'Quick scheduled call + WhatsApp shortlist';

  const lines: string[] = [
    `Hello ${BRAND_CONTACT.brandName},`,
    `Request: ${intentText}`,
    `Name: ${form.contactName.trim() || '[Your Name]'}`,
    `Business: ${form.businessName.trim() || '[Business Name]'}`,
    `Location: ${form.city.trim() || '[City / Godown / Factory Location]'}`,
  ];

  if (form.covers.includes('mediclaim') && form.teamSize.trim()) {
    lines.push(`Team Size: ${form.teamSize.trim()}`);
  }

  if (blueprint.selectedCovers.length > 0) {
    lines.push('Covers Needed:');
    for (const cover of blueprint.selectedCovers) {
      lines.push(`- ${cover.title}: ${cover.selectedOptions.join(', ')}`);
    }
  } else {
    lines.push('Covers Needed: Not yet selected');
  }

  lines.push(`Preferred Contact: ${preferenceText}`);

  if (form.phone.trim()) {
    lines.push(`WhatsApp / Phone: ${form.phone.trim()}`);
  }
  if (form.email.trim()) {
    lines.push(`Email: ${form.email.trim()}`);
  }
  if (form.notes.trim()) {
    lines.push(`Additional Details: ${form.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(brief: string, digits: string = BRAND_CONTACT.whatsappDigits): string {
  const cleanDigits = normalizePhoneDigits(digits);
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(brief)}`;
}

export function buildMailtoUrl(
  brief: string,
  businessName: string,
  email: string = BRAND_CONTACT.email
): string {
  const subject = businessName.trim()
    ? `Business Insurance Quote Request — ${businessName.trim()}`
    : 'Business Insurance Quote Request';
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(brief)}`;
}

export function filterFaqs(faqs: FaqItem[], category: FaqCategory, query: string): FaqItem[] {
  const normalizedQuery = query.trim().toLowerCase();
  const escaped = normalizedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const shortWordPattern =
    normalizedQuery.length > 0 && normalizedQuery.length <= 2
      ? new RegExp(`\\b${escaped}`, 'i')
      : null;

  return faqs.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    if (shortWordPattern) {
      return (
        shortWordPattern.test(item.question) ||
        shortWordPattern.test(item.answer) ||
        shortWordPattern.test(item.categoryLabel)
      );
    }

    return (
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.answer.toLowerCase().includes(normalizedQuery) ||
      item.categoryLabel.toLowerCase().includes(normalizedQuery)
    );
  });
}

