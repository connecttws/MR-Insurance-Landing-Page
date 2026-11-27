import { BRAND_CONTACT, COVERAGE_DATA, type CoverId } from '../data/insuranceData';

export type ConsultationIntent = 'new_policy' | 'renewal_review';
export type ContactPreference = 'whatsapp_only' | 'scheduled_call';

export interface BlueprintSelection {
  covers: CoverId[];
  selectedOptionIds: string[];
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
    errors.contactName = 'Please enter your full name.';
  }

  if (!form.businessName.trim() || form.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business or company name.';
  }

  if (!form.city.trim()) {
    errors.city = 'Please enter your city, godown, or factory location.';
  }

  if (form.covers.length === 0) {
    errors.covers = 'Please select at least one cover (Group Mediclaim, Marine, or Fire).';
  }

  const hasPhone = form.phone.trim().length > 0;
  const hasEmail = form.email.trim().length > 0;

  if (!hasPhone && !hasEmail) {
    errors.contactMethod = 'Please provide a WhatsApp number or email address for your shortlist.';
  }

  if (hasPhone && !isValidPhone(form.phone)) {
    errors.phone = 'Enter a valid 10-digit WhatsApp or phone number.';
  }

  if (hasEmail && !isValidEmail(form.email)) {
    errors.email = 'Enter a valid email address.';
  }

  return errors;
}

export function formatWhatsAppBrief(form: QuoteFormState): string {
  const uniqueCovers = Array.from(new Set(form.covers));
  const selectedCovers = COVERAGE_DATA.filter((cover) => uniqueCovers.includes(cover.id)).map(
    (cover) => {
      const matched = cover.options
        .filter((opt) => form.selectedOptionIds.includes(opt.id))
        .map((opt) => opt.label);
      return `${cover.title}${matched.length > 0 ? ` (${matched.join(', ')})` : ''}`;
    }
  );

  const intentText =
    form.intent === 'renewal_review'
      ? 'Existing Policy Renewal Review'
      : 'New Business Insurance Quote';

  const preferenceText =
    form.contactPreference === 'whatsapp_only'
      ? 'WhatsApp only (no spam calls)'
      : 'Scheduled advisor call + WhatsApp shortlist';

  const lines: string[] = [
    `Hello ${BRAND_CONTACT.brandName},`,
    `Request: ${intentText}`,
    `Name: ${form.contactName.trim() || '[Your Name]'}`,
    `Business: ${form.businessName.trim() || '[Business Name]'}`,
    `Location: ${form.city.trim() || '[City / Godown / Factory]'}`,
  ];

  if (form.covers.includes('mediclaim') && form.teamSize.trim()) {
    lines.push(`Team Size: ${form.teamSize.trim()}`);
  }

  lines.push(
    `Covers Needed: ${selectedCovers.length > 0 ? selectedCovers.join('; ') : 'Not selected yet'}`
  );
  lines.push(`Preferred Contact: ${preferenceText}`);

  if (form.phone.trim()) lines.push(`WhatsApp / Phone: ${form.phone.trim()}`);
  if (form.email.trim()) lines.push(`Email: ${form.email.trim()}`);
  if (form.notes.trim()) lines.push(`Details: ${form.notes.trim()}`);

  return lines.join('\n');
}

export function buildWhatsAppUrl(brief: string, digits: string = BRAND_CONTACT.whatsappDigits): string {
  return `https://wa.me/${normalizePhoneDigits(digits)}?text=${encodeURIComponent(brief)}`;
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
