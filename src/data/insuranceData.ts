export type CoverId = 'mediclaim' | 'marine' | 'fire';

export interface CoverOption {
  id: string;
  label: string;
  detail: string;
  defaultSelected?: boolean;
}

export interface CoverDetail {
  id: CoverId;
  title: string;
  shortTitle: string;
  riskProtected: string;
  bullets: string[];
  options: CoverOption[];
}

export interface ProofMetric {
  value: string;
  label: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface WhyPillar {
  title: string;
  description: string;
  icon: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const BRAND_CONTACT = {
  brandName: 'M R Insurance Solutions',
  brandFirst: 'M R ',
  brandHighlight: 'Insurance Solutions',
  whatsappDisplay: '97175 55964',
  whatsappDigits: '91971755964',
  email: 'corporate.care@mrinsurancesolutions.in',
  pdfPath: '/assets/aistudio/MR_Insurance_Landing_Page_Business_Updated_48afdcf8.pdf',
} as const;

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '17 Years',
    label: 'of insurance experience',
  },
  {
    value: '3 Covers',
    label: 'Group Mediclaim, Marine, Fire',
  },
  {
    value: 'All Leading',
    label: 'insurers compared for you',
  },
  {
    value: 'Free',
    label: 'consultation on WhatsApp',
  },
];

export const COVERAGE_DATA: CoverDetail[] = [
  {
    id: 'mediclaim',
    title: 'Group Mediclaim Policy',
    shortTitle: 'Group Mediclaim',
    riskProtected: 'Health of the team',
    bullets: [
      'Hospital expenses for your employees and their families.',
      'Renewal review: we compare premium and coverage for you.',
      'GPA and GTL can be added at competitive prices.',
    ],
    options: [
      {
        id: 'gmc-base',
        label: 'Employee & Family Hospitalization',
        detail: 'Core Group Mediclaim protection',
        defaultSelected: true,
      },
      {
        id: 'gmc-gpa',
        label: 'Group Personal Accident (GPA)',
        detail: 'Competitive add-on price',
      },
      {
        id: 'gmc-gtl',
        label: 'Group Term Life (GTL)',
        detail: 'Competitive add-on price',
      },
      {
        id: 'gmc-renewal',
        label: 'Renewal Review',
        detail: 'Compare premium & coverage',
      },
    ],
  },
  {
    id: 'marine',
    title: 'Marine Insurance',
    shortTitle: 'Marine Insurance',
    riskProtected: 'Goods in transit',
    bullets: [
      'Single Transit: for one shipment.',
      'Open Marine: for year-round dispatches.',
      'Import, Export and Sales Turnover (STOP) policies.',
    ],
    options: [
      {
        id: 'marine-single',
        label: 'Single Transit Policy',
        detail: 'For one shipment',
      },
      {
        id: 'marine-open',
        label: 'Open Marine Policy',
        detail: 'For year-round dispatches',
        defaultSelected: true,
      },
      {
        id: 'marine-stop',
        label: 'Import, Export & STOP Policy',
        detail: 'Sales Turnover policies',
      },
    ],
  },
  {
    id: 'fire',
    title: 'Fire Insurance',
    shortTitle: 'Fire Insurance',
    riskProtected: 'Stock in godown or factory',
    bullets: [
      'Building, Stock, Plant and Machinery.',
      'Risks such as fire, lightning and explosion.',
      'More risks can be added as per policy terms.',
    ],
    options: [
      {
        id: 'fire-building',
        label: 'Building',
        detail: 'Godown, office or factory structure',
        defaultSelected: true,
      },
      {
        id: 'fire-stock',
        label: 'Stock',
        detail: 'Raw materials and stored inventory',
        defaultSelected: true,
      },
      {
        id: 'fire-machinery',
        label: 'Plant & Machinery',
        detail: 'Industrial equipment & machinery',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: 'Step 1',
    title: '1. Tell us about your business',
    description:
      'Book a quick call or message us on WhatsApp. Tell us your team size, what you move or store, and where. We understand your needs and recommend the right protection.',
    icon: '💬',
  },
  {
    step: 'Step 2',
    title: '2. Get your shortlist',
    description:
      'We compare coverage, terms and premium across leading insurers and send the best 2-3 options on WhatsApp with a plain-language explanation.',
    icon: '📋',
  },
  {
    step: 'Step 3',
    title: '3. Policy and claim support',
    description:
      'We guide you through documents and formalities. After issuance, we stay with you for servicing and claims.',
    icon: '🛡️',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    title: 'Expert Advisor, Not a Call Center',
    description:
      'Talk directly to your advisor on call or WhatsApp. A real person who supports you whenever you need help.',
    icon: '👤',
  },
  {
    title: 'With You at Claim Time',
    description:
      'We support you through the claim process. For Group Mediclaim, your employee does not have to run to HR; we follow up with them directly.',
    icon: '🤝',
  },
  {
    title: 'Experience with Corporate Clients',
    description:
      '17 years of handling business and corporate insurance, from small firms to large teams.',
    icon: '🏢',
  },
  {
    title: 'Unbiased, Client-First Advice',
    description:
      'We suggest policies based only on what protects you best, not on what one company wants to sell.',
    icon: '⚖️',
  },
  {
    title: 'Lifetime Relationship',
    description:
      'From choosing the policy to issuance, renewal review and claims, we stay with you as your business grows.',
    icon: '♾️',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Sir helped me a lot in taking the suitable health insurance and patiently explained me all the benefits in the policy and timely replied to my queries.',
    author: 'Hari Chandana Varanasi',
    role: 'Health Insurance Client',
  },
  {
    quote:
      'I was searching for good health and term insurance policies and happened to come across with MR Insurance. And he has helped me understand the key things to look for.',
    author: 'Hari Subrahmanyam',
    role: 'Health & Term Insurance Client',
  },
  {
    quote:
      'MR insurance was very professional and helped me understand insurance thoroughly. He was patient enough to address all my doubts. Strongly recommend them.',
    author: 'Shubhashish Chowdhury',
    role: 'Verified Policyholder',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Is the consultation really free?',
    answer:
      "Yes. Advice, comparison and your shortlist are free. You pay only the insurer's premium if you decide to buy, and the premium is set by the insurer, not by us.",
  },
  {
    question: 'Will I get spam calls?',
    answer:
      'No. We contact you on WhatsApp about your request only, and we call only if you ask us to.',
  },
  {
    question: 'Do you recommend plans from all insurers?',
    answer:
      'We work with leading general, health and life insurers and recommend what fits your business and needs. We do not push any one company.',
  },
  {
    question: 'What is covered under Group Mediclaim?',
    answer:
      'Group Mediclaim covers hospital expenses of your employees and their families, as per policy terms. We also help add GPA and GTL at competitive prices.',
  },
  {
    question: 'Which Marine policies do you arrange?',
    answer:
      'Single Transit for one shipment, Open Marine for regular dispatches through the year, and Import, Export and Sales Turnover (STOP) policies.',
  },
  {
    question: 'What does Fire insurance cover?',
    answer:
      'Building, Stock, and Plant and Machinery against risks such as fire, lightning and explosion. Additional risks can be added as per policy terms.',
  },
  {
    question: 'Will you help me during a claim?',
    answer:
      "Yes. We guide you through the process, help with documents, and follow up with the insurer if a claim is delayed. Claim approval is the insurer's decision as per policy terms.",
  },
  {
    question: 'Does my employee need to go to HR for a Group Mediclaim claim?',
    answer:
      'No. We follow up directly with the employee, so they do not have to run around.',
  },
  {
    question: 'I already have a policy. Can you review it?',
    answer:
      'Yes. We will tell you honestly whether it is enough or whether a change makes sense. We never ask you to cancel an existing policy before the new one is issued.',
  },
];
