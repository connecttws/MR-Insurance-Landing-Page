import { BRAND_CONTACT, FORM_COVER_OPTIONS, type CoverId } from '../data/insuranceData';

export type ConsultationIntent = 'New quote' | 'Renewal review';

export interface QuoteFormState {
  intent: ConsultationIntent;
  covers: CoverId[];
  contactName: string;
  businessName: string;
  phone: string;
  city: string;
  teamSize: string;
  notes: string;
  consent: boolean;
}

export interface QuoteValidationErrors {
  covers?: string;
  contactName?: string;
  businessName?: string;
  phone?: string;
  city?: string;
  consent?: string;
}

export function createInitialQuoteForm(): QuoteFormState {
  return {
    intent: 'New quote',
    covers: ['mediclaim'],
    contactName: '',
    businessName: '',
    phone: '',
    city: '',
    teamSize: '',
    notes: '',
    consent: false,
  };
}

export function normalizeIndianMobile(raw: string): string {
  return raw.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
}

export function isValidIndianMobile(raw: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianMobile(raw));
}

export function validateQuoteForm(form: QuoteFormState): QuoteValidationErrors {
  const errors: QuoteValidationErrors = {};

  if (form.covers.length === 0) {
    errors.covers = 'Please select at least one cover.';
  }

  if (!form.contactName.trim()) {
    errors.contactName = 'Please enter your full name.';
  }

  if (!form.businessName.trim()) {
    errors.businessName = 'Please enter your business / company name.';
  }

  if (!isValidIndianMobile(form.phone)) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  if (!form.city.trim()) {
    errors.city = 'Please enter your city, godown, or factory location.';
  }

  if (!form.consent) {
    errors.consent = 'Please tick the consent box.';
  }

  return errors;
}

export function formatWhatsAppBrief(form: QuoteFormState): string {
  const coverLabels = FORM_COVER_OPTIONS.filter((opt) => form.covers.includes(opt.id)).map(
    (opt) => opt.label
  );

  const lines: string[] = [
    'Hello, I want a free business insurance consultation.',
    `Type: ${form.intent}`,
    `Covers: ${coverLabels.join(', ')}`,
    `Name: ${form.contactName.trim()}`,
    `Company: ${form.businessName.trim()}`,
    `Phone: ${normalizeIndianMobile(form.phone)}`,
    `Location: ${form.city.trim()}`,
  ];

  if (form.teamSize.trim()) {
    lines.push(`Team size: ${form.teamSize.trim()}`);
  }

  if (form.notes.trim()) {
    lines.push(`Notes: ${form.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(
  message: string,
  digits: string = BRAND_CONTACT.whatsappDigits
): string {
  const cleanDigits = digits.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
