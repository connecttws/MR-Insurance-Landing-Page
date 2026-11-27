# M R Insurance Solutions · Business Insurance Advisory Landing Page

A modern, high-converting Next.js 16 (App Router) + Tailwind CSS v4 landing page built for **M R Insurance Solutions**, providing honest, multi-insurer comparison and advisory across Group Mediclaim, Marine Insurance, and Fire Insurance.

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
  - *Three Risks Every Business Faces*
  - *Unbiased Multi-Insurer Shortlist*
  - *Standing By You at Claim Time*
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
