import { FileText, Mail, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '../data/insuranceData';
import { buildWhatsAppUrl } from '../utils/quoteLogic';

export function Footer() {
  const whatsAppHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONTACT.brandName}, I would like to discuss business insurance options.`
  );

  return (
    <footer className="bg-white py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E5D9EE]">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-extrabold text-[#4A146B] tracking-tight">
              {BRAND_CONTACT.brandName}
            </p>
            <p className="mt-2 text-sm text-[#584D63] leading-relaxed max-w-sm">
              17 years of honest, client-first corporate and business insurance advisory for Group
              Mediclaim, Marine, and Fire protection.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold text-[#4A146B] tracking-wide mb-3">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm text-[#4A3F55]">
              <li>
                <a href="#coverage" className="hover:text-[#4A146B] hover:underline underline-offset-4">
                  What We Cover
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#4A146B] hover:underline underline-offset-4">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#4A146B] hover:underline underline-offset-4">
                  Why M R Insurance Solutions
                </a>
              </li>
              <li>
                <a href="#quote" className="hover:text-[#4A146B] hover:underline underline-offset-4">
                  Get Free Quote
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#4A146B] hover:underline underline-offset-4">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold text-[#4A146B] tracking-wide mb-3">
              Direct Advisory Desk
            </h2>
            <ul className="space-y-2.5 text-sm text-[#1E1626]">
              <li>
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#15803D] hover:underline underline-offset-4"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">WhatsApp: {BRAND_CONTACT.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="inline-flex items-center gap-2 text-[#4A146B] hover:underline underline-offset-4 break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={BRAND_CONTACT.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#584D63] hover:text-[#4A146B] hover:underline underline-offset-4"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>View Business Insurance Overview PDF</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B5D7A]">
          <p>
            © {new Date().getFullYear()} {BRAND_CONTACT.brandName}. Business Insurance Advisory.
          </p>
          <p>
            Coverage terms and claim approvals are subject to insurer policy terms and conditions.
          </p>
        </div>
      </div>
    </footer>
  );
}

