import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'M R Insurance Solutions — Free, Honest Business Insurance Advice',
  description:
    'Free, honest business insurance advice for Group Mediclaim, Marine, and Fire insurance. Compare options from all leading insurers on WhatsApp. No spam calls.',
  openGraph: {
    title: 'M R Insurance Solutions — Business Insurance Advisory',
    description:
      'Compare Group Mediclaim, Marine, and Fire insurance across all leading insurers with 17 years of corporate advisory experience. Free consultation on WhatsApp.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M R Insurance Solutions — Business Insurance Advisory',
    description:
      'Compare Group Mediclaim, Marine, and Fire insurance across all leading insurers with 17 years of experience. Free consultation on WhatsApp.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
