export type CoverId = 'mediclaim' | 'marine' | 'fire';

export type FaqCategory = 'all' | 'consultation' | 'coverage' | 'claims';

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
  riskTag: string;
  summary: string;
  bullets: string[];
  claimAdvantage: string;
  options: CoverOption[];
  accentColor: string;
  surfaceTint: string;
  borderTint: string;
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverableTitle: string;
  deliverableSubtitle: string;
  deliverablePoints: string[];
  channelNote: string;
}

export interface Differentiator {
  id: string;
  title: string;
  description: string;
  mrApproach: string;
  typicalPortal: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

export interface InsurerCategory {
  id: string;
  title: string;
  covers: string;
  description: string;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  question: string;
  answer: string;
}

export interface VslChapter {
  id: string;
  index: string;
  duration: string;
  title: string;
  headline: string;
  narration: string;
  keyInsight: string;
  highlightMetric: string;
}

export const BRAND_CONTACT = {
  brandName: 'M R Insurance Solutions',
  whatsappDisplay: '97175 55964',
  whatsappDigits: '91971755964',
  email: 'corporate.care@mrinsurancesolutions.in',
  pdfPath: '/assets/aistudio/MR_Insurance_Landing_Page_Business_Updated_48afdcf8.pdf',
} as const;

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '17 Years',
    label: 'of insurance experience',
    detail: 'Small firms to large corporate teams',
  },
  {
    value: '3 Covers',
    label: 'Group Mediclaim, Marine, Fire',
    detail: 'Team, transit, and facility in one place',
  },
  {
    value: 'All Leading',
    label: 'insurers compared for you',
    detail: 'General, health, and life plans',
  },
  {
    value: 'Free',
    label: 'consultation on WhatsApp',
    detail: 'Zero spam calls, insurer-set premiums',
  },
];

export const VSL_CHAPTERS: VslChapter[] = [
  {
    id: 'risks',
    index: '01',
    duration: '0:00 – 0:45',
    title: 'Three Risks Every Business Faces',
    headline: 'Your team, your stock, and your goods in transit.',
    narration:
      'Every business owner worries about three exposures: hospital expenses for employees, goods moving across highways or ports, and fire or explosion risk at the godown or factory.',
    keyInsight: 'All three covers structured together by one dedicated advisor.',
    highlightMetric: '3 Core Business Covers',
  },
  {
    id: 'shortlist',
    index: '02',
    duration: '0:45 – 1:30',
    title: 'Unbiased Multi-Insurer Shortlist',
    headline: 'Best 2–3 real options in plain language.',
    narration:
      'Instead of pushing one company’s plan, we compare coverage terms, exclusions, and premiums across leading general, health, and life insurers and send a clear shortlist on WhatsApp.',
    keyInsight: 'You pay only the insurer’s premium if you choose to buy.',
    highlightMetric: '0% Bias · Free Advice',
  },
  {
    id: 'claims',
    index: '03',
    duration: '1:30 – 2:15',
    title: 'Standing By You at Claim Time',
    headline: 'Direct advisor follow-up—no HR runaround.',
    narration:
      'For Group Mediclaim claims, your employees never have to run to HR. We guide documentation, coordinate directly with the employee, and follow up with the insurer if a claim is delayed.',
    keyInsight: '17 years of corporate servicing and renewal reviews.',
    highlightMetric: '17 Years Experience',
  },
];

export const COVERAGE_DATA: CoverDetail[] = [
  {
    id: 'mediclaim',
    title: 'Group Mediclaim Policy',
    shortTitle: 'Group Mediclaim',
    riskProtected: 'Health of the team',
    riskTag: 'People & Workforce',
    summary:
      'Protect your employees and their families against unexpected hospitalization expenses while reducing HR claim overhead.',
    bullets: [
      'Hospital expenses for your employees and their families, as per policy terms.',
      'Renewal review: we compare premium and coverage across insurers before you renew.',
      'GPA (Group Personal Accident) and GTL (Group Term Life) can be added at competitive prices.',
    ],
    claimAdvantage:
      'Your employee does not have to run to HR during a medical claim—we follow up with them directly.',
    options: [
      {
        id: 'gmc-base',
        label: 'Employee & Family Hospitalization',
        detail: 'Core Group Mediclaim coverage for your team',
        defaultSelected: true,
      },
      {
        id: 'gmc-gpa',
        label: 'Group Personal Accident (GPA)',
        detail: 'Accidental injury & disability add-on at competitive prices',
      },
      {
        id: 'gmc-gtl',
        label: 'Group Term Life (GTL)',
        detail: 'Life protection add-on for employee families',
      },
      {
        id: 'gmc-renewal',
        label: 'Existing Policy Renewal Review',
        detail: 'Honest comparison of your current premium & terms',
      },
    ],
    accentColor: '#4A146B',
    surfaceTint: '#F7F3FA',
    borderTint: '#DFD0EC',
  },
  {
    id: 'marine',
    title: 'Marine Insurance',
    shortTitle: 'Marine Insurance',
    riskProtected: 'Goods in transit',
    riskTag: 'Logistics & Cargo',
    summary:
      'Safeguard raw materials and finished consignments across single dispatches, year-round movement, or international trade.',
    bullets: [
      'Single Transit: tailored coverage for one specific shipment.',
      'Open Marine: continuous protection for year-round regular dispatches.',
      'Import, Export and Sales Turnover (STOP) policies for end-to-end trade.',
    ],
    claimAdvantage:
      'Complete documentation guidance and insurer follow-up from transit survey to settlement.',
    options: [
      {
        id: 'marine-single',
        label: 'Single Transit Policy',
        detail: 'Protection for one specific domestic or regional shipment',
      },
      {
        id: 'marine-open',
        label: 'Open Marine Policy',
        detail: 'Year-round cover for regular recurring dispatches',
        defaultSelected: true,
      },
      {
        id: 'marine-stop',
        label: 'Import, Export & STOP Policy',
        detail: 'Sales Turnover (STOP) and cross-border cargo protection',
      },
    ],
    accentColor: '#0F4C81',
    surfaceTint: '#F2F6FA',
    borderTint: '#CFDFEE',
  },
  {
    id: 'fire',
    title: 'Fire Insurance',
    shortTitle: 'Fire Insurance',
    riskProtected: 'Stock in godown or factory',
    riskTag: 'Premises & Assets',
    summary:
      'Protect your physical business infrastructure—godowns, factories, offices, stock, and machinery—against catastrophic hazards.',
    bullets: [
      'Covers Building, Stock, and Plant and Machinery.',
      'Protects against core perils including fire, lightning, and explosion.',
      'Additional risks can be added as per policy terms to match site operations.',
    ],
    claimAdvantage:
      'Honest policy adequacy checks so sums insured reflect actual building, stock, and machinery values.',
    options: [
      {
        id: 'fire-building',
        label: 'Building & Premises',
        detail: 'Godown, warehouse, office, or factory structure',
        defaultSelected: true,
      },
      {
        id: 'fire-stock',
        label: 'Stock & Inventory',
        detail: 'Raw materials, work-in-progress, and stored goods',
        defaultSelected: true,
      },
      {
        id: 'fire-machinery',
        label: 'Plant & Machinery',
        detail: 'Production equipment and fixed industrial assets',
      },
      {
        id: 'fire-addons',
        label: 'Additional Peril Add-ons',
        detail: 'Extended risks beyond fire, lightning, and explosion',
      },
    ],
    accentColor: '#CC141B',
    surfaceTint: '#FDF4F4',
    borderTint: '#F2CFD1',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell us about your business',
    description:
      'Book a quick call or message us on WhatsApp. Tell us your team size, what you move or store, and where. We understand your needs and recommend the right protection.',
    deliverableTitle: 'Quick Discovery Intake',
    deliverableSubtitle: '2 minutes on WhatsApp · Zero spam calls',
    deliverablePoints: [
      'Team size & family coverage needs for Group Mediclaim',
      'What goods you move, dispatch frequency, and routes for Marine',
      'Godown or factory location, stock, building, and machinery details for Fire',
      'Optional existing policy copy for an honest renewal gap review',
    ],
    channelNote: 'We contact you on WhatsApp about your request only—calls happen only if you ask.',
  },
  {
    number: '02',
    title: 'Get your shortlist',
    description:
      'We compare coverage, terms and premium across leading insurers and send the best 2–3 options on WhatsApp with a plain-language explanation.',
    deliverableTitle: 'Plain-Language 2–3 Option Shortlist',
    deliverableSubtitle: 'Unbiased multi-insurer comparison · 100% Free',
    deliverablePoints: [
      'Side-by-side comparison of coverage scope, exclusions, and premiums',
      'Add-on pricing clarity for GPA, GTL, STOP, or extended Fire perils',
      'Plain-English breakdown of what fits your business—zero insurer push',
      'Premiums set directly by the insurer, never marked up by us',
    ],
    channelNote: 'You never have to cancel an existing policy before a new one is issued.',
  },
  {
    number: '03',
    title: 'Policy and claim support',
    description:
      'We guide you through documents and formalities. After issuance, we stay with you for servicing and claims.',
    deliverableTitle: 'End-to-End Servicing & Claim Advocacy',
    deliverableSubtitle: 'Direct advisor relationship for the life of your policy',
    deliverablePoints: [
      'Complete documentation and issuance coordination without paperwork friction',
      'Direct Group Mediclaim follow-up with employees so they skip HR bottlenecks',
      'Active follow-up with the insurer if any claim faces delays',
      'Annual renewal reviews as your team size, shipments, and stock grow',
    ],
    channelNote: 'Claim approval remains the insurer’s decision as per policy terms—we fight for smooth processing.',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    id: 'advisor',
    title: 'Expert Advisor, Not a Call Center',
    description:
      'Talk directly to your advisor on call or WhatsApp. A real person who supports you whenever you need help.',
    mrApproach: 'Single dedicated advisor reachable directly on WhatsApp or requested call',
    typicalPortal: 'Rotating call-center agents and repeated follow-up spam calls',
  },
  {
    id: 'claims',
    title: 'With You at Claim Time',
    description:
      'We support you through the claim process. For Group Mediclaim, your employee does not have to run to HR; we follow up with them directly.',
    mrApproach: 'Direct employee claim coordination, document checks, and delay follow-ups',
    typicalPortal: 'Self-service ticket portals leaving HR and employees on their own',
  },
  {
    id: 'experience',
    title: 'Experience with Corporate Clients',
    description:
      '17 years of handling business and corporate insurance, from small firms to large teams.',
    mrApproach: '17 years structuring policies for SMEs, godowns, factories, and large teams',
    typicalPortal: 'Scripted retail agents unfamiliar with STOP or factory Fire terms',
  },
  {
    id: 'unbiased',
    title: 'Unbiased, Client-First Advice',
    description:
      'We suggest policies based only on what protects you best, not on what one company wants to sell.',
    mrApproach: 'Best 2–3 options from leading insurers explained in plain language',
    typicalPortal: 'Single-insurer push or highest-commission plan featured first',
  },
  {
    id: 'lifetime',
    title: 'Lifetime Relationship',
    description:
      'From choosing the policy to issuance, renewal review and claims, we stay with you as your business grows.',
    mrApproach: 'Ongoing servicing, endorsements, honest renewal audits, and claim support',
    typicalPortal: 'Support drops off immediately after policy payment is collected',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'hari-chandana',
    quote:
      'Sir helped me a lot in taking the suitable health insurance and patiently explained me all the benefits in the policy and timely replied to my queries.',
    author: 'Hari Chandana Varanasi',
    context: 'Health Insurance Policyholder · Policy Benefits & Responsive Advisory',
  },
  {
    id: 'hari-subrahmanyam',
    quote:
      'I was searching for good health and term insurance policies and happened to come across with MR Insurance. And he has helped me understand the key things to look for.',
    author: 'Hari Subrahmanyam',
    context: 'Health & Term Insurance Client · Unbiased Policy Selection',
  },
  {
    id: 'shubhashish',
    quote:
      'MR insurance was very professional and helped me understand insurance thoroughly. He was patient enough to address all my doubts. Strongly recommend them.',
    author: 'Shubhashish Chowdhury',
    context: 'Insurance Client · Plain-Language Guidance & Doubt Resolution',
  },
];

export const INSURER_CATEGORIES: InsurerCategory[] = [
  {
    id: 'general',
    title: 'Leading General Insurers',
    covers: 'Marine, Fire & Group Personal Accident',
    description:
      'Compare transit terms (Single, Open Marine, STOP) and Fire coverage across building, stock, and plant & machinery.',
  },
  {
    id: 'health',
    title: 'Leading Health Insurers',
    covers: 'Group Mediclaim & Renewal Audits',
    description:
      'Evaluate hospital networks, family floater limits, waiting-period waivers, and renewal premiums side by side.',
  },
  {
    id: 'life',
    title: 'Leading Life Insurers',
    covers: 'Group Term Life (GTL) Add-ons',
    description:
      'Add competitive Group Term Life protection alongside your employee mediclaim structure with clean underwriting.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-free',
    category: 'consultation',
    categoryLabel: 'Consultation & Privacy',
    question: 'Is the consultation really free?',
    answer:
      "Yes. Advice, comparison and your shortlist are free. You pay only the insurer's premium if you decide to buy, and the premium is set by the insurer, not by us.",
  },
  {
    id: 'faq-spam',
    category: 'consultation',
    categoryLabel: 'Consultation & Privacy',
    question: 'Will I get spam calls?',
    answer:
      'No. We contact you on WhatsApp about your request only, and we call only if you ask us to.',
  },
  {
    id: 'faq-all-insurers',
    category: 'consultation',
    categoryLabel: 'Consultation & Privacy',
    question: 'Do you recommend plans from all insurers?',
    answer:
      'We work with leading general, health and life insurers and recommend what fits your business and needs. We do not push any one company.',
  },
  {
    id: 'faq-mediclaim',
    category: 'coverage',
    categoryLabel: 'Coverage Details',
    question: 'What is covered under Group Mediclaim?',
    answer:
      'Group Mediclaim covers hospital expenses of your employees and their families, as per policy terms. We also help add GPA and GTL at competitive prices.',
  },
  {
    id: 'faq-marine',
    category: 'coverage',
    categoryLabel: 'Coverage Details',
    question: 'Which Marine policies do you arrange?',
    answer:
      'Single Transit for one shipment, Open Marine for regular dispatches through the year, and Import, Export and Sales Turnover (STOP) policies.',
  },
  {
    id: 'faq-fire',
    category: 'coverage',
    categoryLabel: 'Coverage Details',
    question: 'What does Fire insurance cover?',
    answer:
      'Building, Stock, and Plant and Machinery against risks such as fire, lightning and explosion. Additional risks can be added as per policy terms.',
  },
  {
    id: 'faq-claim-help',
    category: 'claims',
    categoryLabel: 'Claims & Renewals',
    question: 'Will you help me during a claim?',
    answer:
      "Yes. We guide you through the process, help with documents, and follow up with the insurer if a claim is delayed. Claim approval is the insurer's decision as per policy terms.",
  },
  {
    id: 'faq-hr-claim',
    category: 'claims',
    categoryLabel: 'Claims & Renewals',
    question: 'Does my employee need to go to HR for a Group Mediclaim claim?',
    answer:
      'No. We follow up directly with the employee, so they do not have to run around.',
  },
  {
    id: 'faq-review',
    category: 'claims',
    categoryLabel: 'Claims & Renewals',
    question: 'I already have a policy. Can you review it?',
    answer:
      'Yes. We will tell you honestly whether it is enough or whether a change makes sense. We never ask you to cancel an existing policy before the new one is issued.',
  },
];

