import type { Metadata } from 'next';
import { Inter, Outfit, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['600'],
  style: ['italic'],
});

export const metadata: Metadata = {
  title: 'M R Insurance Solutions — Corporate & Business Insurance Advisory',
  description:
    'Group Mediclaim, GPA, GTL, Marine and Fire insurance for businesses. Multi-insurer comparison, renewal negotiation, endorsements and claim support. 19+ years of experience.',
  openGraph: {
    title: 'M R Insurance Solutions — Corporate & Business Insurance Advisory',
    description:
      'Group Mediclaim, GPA, GTL, Marine and Fire insurance for businesses. Multi-insurer comparison, renewal negotiation, endorsements and claim support. 19+ years of experience.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M R Insurance Solutions — Corporate & Business Insurance Advisory',
    description:
      'Group Mediclaim, GPA, GTL, Marine and Fire insurance for businesses. Multi-insurer comparison, renewal negotiation, endorsements and claim support. 19+ years of experience.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
