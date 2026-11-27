# M R Insurance Solutions · Business Insurance Advisory Landing Page

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

A modern, high-converting Next.js 16 (App Router) + Tailwind CSS v4 landing page built for **M R Insurance Solutions**, providing honest, multi-insurer comparison and corporate advisory across Group Mediclaim, Marine Insurance, and Fire Insurance.

---

## 🔗 Repository

- **GitHub Repository**: [https://github.com/connecttws/MR-Insurance-Landing-Page](https://github.com/connecttws/MR-Insurance-Landing-Page)

---

## 🏢 Overview & Value Proposition

M R Insurance Solutions delivers unbiased, multi-insurer comparison and dedicated claims assistance for commercial enterprises, factories, warehouses, and growing teams.

- **17+ Years of Advisory Experience**: Deep domain knowledge in corporate risk underwriting and claims navigation.
- **3 Core Commercial Covers**:
  1. 🏥 **Group Mediclaim (GMC)**: Comprehensive employee healthcare, cashless hospitalization, and corporate wellness.
  2. 🚢 **Marine Cargo Insurance**: Transit protection across road, rail, air, and sea freight.
  3. 🔥 **Fire & Special Perils Insurance**: Complete safeguard for plant, machinery, godowns, and raw stock.
- **Transparent Multi-Carrier Comparisons**: Independent quotes from all leading Indian insurers with zero bias.
- **Dedicated Claim Advocacy**: Hands-on assistance when claims occur, eliminating carrier friction.
- **Instant Advisory Access**: Direct WhatsApp and phone consultation without persistent sales spam.

---

## 🎨 Design System & Visual Identity

The interface is built around an authoritative, trustworthy corporate palette customized for institutional risk management:

- **Brand Primary**: Deep Plum (`#4A146B`) & Plum Deep (`#350C4F`) conveying financial stability and discretion.
- **Action Accents**: Crimson (`#CC141B`) for primary CTAs and WhatsApp Green (`#15803D`) for instant messaging.
- **Policy Tint Surfaces**:
  - 🏥 Mediclaim Tint: `#F7F3FA`
  - 🚢 Marine Tint: `#F2F6FA`
  - 🔥 Fire Tint: `#FDF4F4`
- **Typography**:
  - **Display / Headings**: Plus Jakarta Sans (humanist clarity, executive presence)
  - **Body / Prose**: DM Sans (high legibility for commercial insurance policy text)
  - **Data / Metrics**: IBM Plex Mono (precise quotation numbers and policy clauses)

---

## 🚀 Key Features & Architectural Highlights

### 1. Interactive Coverage Explorer (`CoverageExplorer.tsx`)
- Interactive blueprint selection allowing business owners to select single or multi-policy bundles.
- Automatically maps coverage requirements into the downstream quote form.

### 2. Multi-Step Quote Builder (`QuoteBuilderSection.tsx`)
- Real-time synchronization with blueprint selections via `quoteLogic.ts`.
- Captures risk profile, company size, and policy history for tailored quote delivery over WhatsApp and email.

### 3. VSL Chapters & Credibility Framework (`HeroSection.tsx`)
- Structured video sales letter chapters:
  - *Three Risks Every Business Faces* (0:00 – 0:45)
  - *Unbiased Multi-Insurer Shortlist* (0:45 – 1:30)
  - *Standing By You at Claim Time* (1:30 – 2:15)
- Proof metrics and trust indicators.

### 4. 3-Step Clear Process (`ProcessSection.tsx`)
- Guided breakdown:
  1. *Tell us about your business* (Risk intake)
  2. *Get your shortlist* (Carrier comparison matrix)
  3. *Policy & claim support* (Issuance & dedicated claim advocate)

### 5. Client Proof & Carrier Network (`WhyAndProofSection.tsx`)
- Real-world client case studies and partner badges covering leading Indian insurance providers.

### 6. Interactive FAQ (`FaqSection.tsx`)
- Resolves key buyer objections around premium deduction, cashless networks, claim turnaround times, and policy transitions.

---

## 📂 Project Structure

```
MR-Insurance-Landing-Page/
├── public/
│   └── assets/aistudio/        # Downloadable overview PDF and media assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Tailwind v4 theme configuration & custom styles
│   │   ├── layout.tsx          # Root HTML layout and metadata
│   │   └── page.tsx            # Main landing page controller & state management
│   ├── components/
│   │   ├── Navbar.tsx          # Header with logo, navigation links, and call triggers
│   │   ├── HeroSection.tsx     # Hero banner, VSL chapters, and proof metrics
│   │   ├── CoverageExplorer.tsx# Interactive 3-cover blueprint selector
│   │   ├── ProcessSection.tsx  # 3-step operational workflow
│   │   ├── WhyAndProofSection.tsx # Client reviews & carrier partner logos
│   │   ├── QuoteBuilderSection.tsx# Dynamic multi-cover quote generator
│   │   ├── FaqSection.tsx      # Expandable accordion answering common questions
│   │   └── Footer.tsx          # Corporate details, disclaimer, and contact info
│   ├── data/
│   │   └── insuranceData.ts    # Comprehensive product specifications & content data
│   └── utils/
│       └── quoteLogic.ts       # State management & dynamic pricing calculation engine
├── visual-data/
│   ├── content.json            # Content model & copy definitions
│   └── design.json             # Design tokens, color palette, & typography
├── package.json
└── tsconfig.json
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, React 19)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + PostCSS
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript 5
- **Linting**: ESLint 9

---

## 💻 Getting Started

### Prerequisites
- Node.js 18.x or later
- npm or pnpm

### Installation

```bash
# Navigate to the project directory
cd "C:\Users\ashis\Desktop\Our TWS\MR-Insurance-Landing-Page"

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

---

## 📞 Advisory & Contact Channels

- **WhatsApp Consultation**: [+91 97175 55964](https://wa.me/91971755964)
- **Corporate Care Email**: [corporate.care@mrinsurancesolutions.in](mailto:corporate.care@mrinsurancesolutions.in)
- **Business Advisory Guide**: Download the updated overview PDF in [`public/assets/aistudio/`](file:///c:/Users/ashis/Desktop/Our%20TWS/MR-Insurance-Landing-Page/public/assets/aistudio/MR_Insurance_Landing_Page_Business_Updated_48afdcf8.pdf).
