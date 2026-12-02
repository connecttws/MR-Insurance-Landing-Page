export type CoverId = 'mediclaim' | 'marine' | 'fire' | 'other';

export interface CoverDetail {
  id: CoverId;
  title: string;
  formLabel: string;
  riskProtected: string;
  bullets: string[];
}

export interface ProofMetric {
  value: string;
  label: string;
}

export interface HrFeatureItem {
  title: string;
  description: string;
}

export interface ProcessStepItem {
  stepNumber: number;
  title: string;
  description: string;
}

export interface GettingStartedCard {
  title: string;
  items: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  featured?: boolean;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ProductCategory {
  title: string;
  items: string[];
}

export const BRAND_CONTACT = {
  brandName: 'M R Insurance Solutions',
  logoPath: '/assets/logo.png',
  eyebrow: 'Corporate & Business Insurance Advisory',
  whatsappDisplay: '97175 55964',
  whatsappDigits: '919717555964',
  callDisplay: '98999 36835',
  callHref: 'tel:+919899936835',
  email: 'corporate.care@mrinsurancesolutions.in',
  address: '15A, 3rd Floor, Pratap Nagar, Mayur Vihar Phase-1, Delhi-110091',
  vslUrl: '',
} as const;

export const NAV_ITEMS = [
  { label: 'What We Cover', href: '#cover' },
  { label: 'For HR Teams', href: '#hr' },
  { label: 'How It Works', href: '#how' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Products', href: '#products' },
] as const;

export const HERO_CONTENT = {
  eyebrow: 'Corporate & Business Insurance Advisory',
  titlePrefix: 'Insurance that protects your people, your goods and your premises:',
  titleHighlight: 'Group Mediclaim, Marine & Fire',
  subtext:
    'We compare leading insurers, negotiate your renewal, handle endorsements, and stay with your team when a claim happens. Free, honest advice from a named advisor.',
  sloganFirst: 'Insurance Made Simple.',
  sloganHighlight: 'Claims Made Easy.',
  vslTitle: 'Watch: how we protect your team, goods in transit and premises',
  vslBadge: 'Video',
  primaryCta: 'Get My Free Business Insurance Quote →',
  secondaryCta: 'Chat on WhatsApp',
  whatsappPrefill: 'Hi, I want a free business insurance consultation.',
  ticks: ['Expert advice', 'No spam calls', 'Plain-language shortlist'],
} as const;

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '19+ Years',
    label: 'of insurance experience',
  },
  {
    value: 'Corporate Focus',
    label: 'from small firms to large teams',
  },
  {
    value: 'Leading Insurers',
    label: 'compared side by side',
  },
  {
    value: 'Named Advisor',
    label: 'one point of contact',
  },
];

export const RISK_STRIP = {
  kicker: 'One partner for your business risks',
  chips: [
    'Group Mediclaim',
    'Group Personal Accident',
    'Group Term Life',
    'Marine & STOP',
    'Fire & Factory',
    'Liability',
    'Property',
  ],
} as const;

export const COVERAGE_DATA: CoverDetail[] = [
  {
    id: 'mediclaim',
    title: 'Group Mediclaim',
    formLabel: 'Group Mediclaim',
    riskProtected: 'Team Health',
    bullets: [
      'Hospital expenses for employees and their families',
      'Renewal review: we compare premium and coverage',
      'Optional parents cover, GPA and GTL add-ons',
    ],
  },
  {
    id: 'marine',
    title: 'Marine Insurance',
    formLabel: 'Marine',
    riskProtected: 'Goods in Transit',
    bullets: [
      'Single Transit: for one shipment',
      'Open Marine: for year-round dispatches',
      'Import, Export and Sales Turnover (STOP) policies',
    ],
  },
  {
    id: 'fire',
    title: 'Fire Insurance',
    formLabel: 'Fire',
    riskProtected: 'Premises & Stock',
    bullets: [
      'Building, stock, plant and machinery',
      'Fire, lightning and explosion',
      'More risks can be added as per policy terms',
    ],
  },
];

export const FORM_COVER_OPTIONS: { id: CoverId; label: string }[] = [
  { id: 'mediclaim', label: 'Group Mediclaim' },
  { id: 'marine', label: 'Marine' },
  { id: 'fire', label: 'Fire' },
  { id: 'other', label: 'Other' },
];

export const HR_FEATURES: HrFeatureItem[] = [
  {
    title: 'Renewal negotiation',
    description:
      'We benchmark your current policy against other insurers and negotiate terms, premium and coverage before you renew.',
  },
  {
    title: 'Policy structuring',
    description:
      'Sum insured, room rent, co-pay, sub-limits, waiting-period waivers and parents cover, designed around your workforce.',
  },
  {
    title: 'Endorsements',
    description:
      'New joiners, exits and corrections handled with the insurer, so HR does not manage the paperwork.',
  },
  {
    title: 'Employee communication',
    description:
      'E-cards and a clear summary of benefits reach every employee, so they know what is covered before they need it.',
  },
  {
    title: 'Claims and escalation',
    description:
      'We follow up with the employee, TPA and insurer. Your employee does not have to run to HR for a Group Mediclaim claim.',
  },
  {
    title: 'Confidentiality',
    description:
      'Employee data is used only for insurance purposes and shared only with the insurer and TPA. NDA available on request.',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    stepNumber: 1,
    title: 'Tell us about your business',
    description:
      'Share team size, what you move or store, and where. Message us on WhatsApp or fill the form below.',
  },
  {
    stepNumber: 2,
    title: 'Get your shortlist',
    description:
      'We compare coverage, terms and premium across leading insurers and send the best 2–3 options with a plain-language explanation.',
  },
  {
    stepNumber: 3,
    title: 'Policy issuance',
    description:
      'We take care of documents and formalities, and brief your team on what is covered.',
  },
  {
    stepNumber: 4,
    title: 'Servicing & claims',
    description: 'Endorsements, renewals and claim support, handled by the same advisor.',
  },
];

export const GETTING_STARTED_CARDS: GettingStartedCard[] = [
  {
    title: 'Group Mediclaim',
    items: [
      'Employee census (age, gender, relation)',
      "Last 3 years' claim data",
      'Current policy schedule and terms',
    ],
  },
  {
    title: 'Marine',
    items: [
      'Commodity and packing',
      'Routes and mode of transport',
      'Per-shipment value or annual turnover',
    ],
  },
  {
    title: 'Fire',
    items: [
      'Location and type of construction',
      'Sum insured: building, stock, machinery',
      'Existing policy and claim history',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    featured: true,
    quote:
      "It's been really great working with M R Insurance on all my insurance needs. He really made the experience stress free. They are doing very best negotiation with insurance companies and providing us unmatchable premium rates in all the products like, Staff Mediclaim, workmen compensation, motor insurance etc.. I would have been a wreck had I gone anywhere else but M R Insurance made the experience stress free, and I'm so thankful to their entire team members for all the help.",
    author: 'Mayank Singh Suryavanshi',
    role: 'AVP - Commercial & Corporate Governance, BNK Power Solutions Pvt Ltd (Lucknow, U.P.)',
  },
  {
    quote:
      'Sir helped me a lot in taking the suitable health insurance and patiently explained me all the benefits in the policy and timely replied to my queries.',
    author: 'Hari Chandana Varanasi',
    role: 'Health insurance client',
  },
  {
    quote:
      'I was searching for good health and term insurance policies and happened to come across MR Insurance. And he has helped me understand the key things to look for.',
    author: 'Hari Subrahmanyam',
    role: 'Health & term insurance client',
  },
  {
    quote:
      'MR insurance was very professional and helped me understand insurance thoroughly. He was patient enough to address all my doubts. Strongly recommend them.',
    author: 'Shubhashish Chowdhury',
    role: 'Policyholder',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'How do you approach our renewal if we already have an insurer?',
    answer:
      'We study your current policy, claims experience and workforce profile, then benchmark it against other insurers. We negotiate premium, terms and coverage before the renewal date, and tell you honestly if the current policy is already the right one.',
  },
  {
    question: 'Can you restructure our Group Mediclaim to fit our workforce?',
    answer:
      "Yes. We advise on sum insured bands, room rent, co-pay, sub-limits, waiting-period waivers, maternity and parents cover, and on how to add optional top-ups that employees pay for, subject to the insurer's terms.",
  },
  {
    question: 'How are you paid? Is there any fee for us?',
    answer:
      'Our advice and comparison are free. You pay only the insurer\'s premium. Like other insurance intermediaries, we receive remuneration from the insurer as permitted under IRDAI rules, and it does not add to your premium.',
  },
  {
    question: 'How do you handle endorsements for joiners, leavers and corrections?',
    answer:
      'HR shares the changes in an agreed format. We process them with the insurer, track them to completion, and make sure new members receive their e-cards. Timelines are agreed with you upfront.',
  },
  {
    question: 'What happens when an employee has a claim?',
    answer:
      "We guide the employee on cashless or reimbursement, help with documents, and follow up with the TPA and insurer. If a claim is delayed or queried, we escalate it. Claim approval is the insurer's decision as per policy terms.",
  },
  {
    question: 'Does my employee need to go to HR for a Group Mediclaim claim?',
    answer: 'No. We follow up with the employee directly and keep HR informed where needed.',
  },
  {
    question: 'Can you manage all our business covers under one advisor?',
    answer:
      'Yes. Group Mediclaim, GPA, GTL, Marine, Fire, Liability and Property can be handled by the same advisory desk, with renewals tracked together.',
  },
  {
    question: 'How do you protect our employee and business data?',
    answer:
      'Data is used only for insurance purposes and shared only with the insurer and TPA. We do not sell or market it. We can sign an NDA before you share employee data.',
  },
  {
    question: 'What information do you need to give us a quote?',
    answer:
      "For Group Mediclaim: employee census, last 3 years' claim data and the current policy schedule. For Marine: commodity, route and values. For Fire: location, construction and sums insured. See the checklist above.",
  },
  {
    question: 'I already have a policy. Can you review it?',
    answer:
      'Yes. We will tell you honestly whether it is enough or whether a change makes sense. We never ask you to cancel an existing policy before the new one is issued.',
  },
  {
    question: 'Will I get spam calls?',
    answer: 'No. We contact you on WhatsApp about your request only, and call only if you ask us to.',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    title: 'Business Insurance',
    items: [
      'Directors and Officers Liability Insurance',
      'Professional Liability Insurance (PLI)',
      'Fire',
      'Marine',
      'Public Liability',
      'Workmen Compensation',
    ],
  },
  {
    title: 'Employee Benefit',
    items: [
      'Group Term Life Insurance',
      'Group Mediclaim',
      'Group Personal Accident (GPA)',
      'Term Life Insurance',
    ],
  },
  {
    title: 'Health Insurance',
    items: [
      'Diabetes Plan',
      'Maternity Policy (only 6-month waiting period)',
      'Individual Plan',
      'Family Floater',
      'Employee Benefit',
      'Senior Citizen Mediclaim Policy',
    ],
  },
  {
    title: 'Motor Insurance',
    items: [
      'Bus Insurance',
      'Taxi Insurance',
      'Fleet Insurance',
      'Bike Insurance',
      'Pvt Car Insurance',
      'Commercial Vehicle',
      'Misc Insurance',
    ],
  },
];

export const LEGAL_CONTENT = {
  privacyTitle: 'Privacy Policy',
  privacyText:
    'We collect only the details you enter in the form (name, business name, phone, location and notes) to respond to your request and prepare your insurance comparison. We contact you on WhatsApp, by call or by email about this request only. We share your details with an insurer or TPA only when you decide to proceed with a policy. We do not sell your data. To correct or delete your details, write to corporate.care@mrinsurancesolutions.in.',
  termsTitle: 'Terms of Use',
  termsText:
    'Information on this page is for general guidance and is not an offer of insurance. Premiums, coverage and claim approval are decided by the insurer as per the policy terms and conditions.',
} as const;

export const FOOTER_CONTENT = {
  tagline: 'Corporate & business insurance advisory',
  description:
    "19+ years of experience. One advisor for your team's health cover, your goods in transit and your premises.",
  badge: '✓ IRDAI-licensed insurance intermediary',
  quickLinks: [
    { label: 'What We Cover', href: '#cover' },
    { label: 'For HR Teams', href: '#hr' },
    { label: 'How It Works', href: '#how' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Our Products', href: '#products' },
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms of Use', href: '#terms' },
  ],
  whatWeInsure: [
    'Group Mediclaim, GPA & GTL',
    'Marine & STOP',
    'Fire & Factory',
    'Liability & Workmen Compensation',
    'Health & Term Life',
    'Motor & Fleet',
  ],
  advisoryNotice:
    "Advice, comparison and your shortlist are free. You pay only the insurer's premium if you decide to buy. Premiums are set by the insurer and claim approval is the insurer's decision as per policy terms.",
  legalNotice:
    'M R Insurance Solutions is an IRDAI-licensed insurance intermediary. Insurance is the subject matter of solicitation. Please read the sales brochure carefully before concluding a sale.',
} as const;
