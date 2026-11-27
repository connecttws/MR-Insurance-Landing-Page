import type { Metadata } from 'next';
import { DM_Sans, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'M R Insurance Solutions — Business Insurance Advisory',
  description:
    'Free, honest business insurance advice for Group Mediclaim, Marine, and Fire insurance. Compare leading insurers and get direct advisor support at claim time.',
  openGraph: {
    title: 'M R Insurance Solutions — Business Insurance Advisory',
    description:
      'Compare Group Mediclaim, Marine, and Fire insurance across leading insurers with 17 years of corporate advisory experience. Free consultation on WhatsApp. No spam calls.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M R Insurance Solutions — Business Insurance Advisory',
    description:
      'Compare Group Mediclaim, Marine, and Fire insurance across leading insurers with 17 years of corporate advisory experience. Free consultation on WhatsApp. No spam calls.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${plusJakarta.variable} ${ibmPlexMono.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#1E1626] antialiased selection:bg-[#4A146B]/15 selection:text-[#4A146B]">
        {children}
      </body>
    </html>
  );
}

