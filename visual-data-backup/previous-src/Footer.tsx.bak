import { BRAND_CONTACT } from '../data/insuranceData';
import { buildWhatsAppUrl } from '../utils/quoteLogic';
import styles from './Footer.module.css';

export default function Footer() {
  const whatsAppHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONTACT.brandName}, I would like to discuss business insurance options.`
  );

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand Col */}
          <div className={styles.brandCol}>
            <a href="#top" className={styles.logo}>
              M R <span className={styles.logoAccent}>Insurance Solutions</span>
            </a>
            <span className={styles.subBrand}>17 Years · Corporate &amp; Business Insurance Advisory</span>
            <p className={styles.brandDesc}>
              Free, honest insurance advice for your business: Group Mediclaim, Marine and Fire. We
              compare leading insurers and stand by you at claim time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.colTitle}>Navigation</h4>
            <ul className={styles.linkList}>
              <li className={styles.linkItem}>
                <a href="#what-we-cover">What We Cover</a>
              </li>
              <li className={styles.linkItem}>
                <a href="#how-it-works">How It Works</a>
              </li>
              <li className={styles.linkItem}>
                <a href="#why-us">Why M R Insurance Solutions</a>
              </li>
              <li className={styles.linkItem}>
                <a href="#apply-form">Get Free Quote</a>
              </li>
            </ul>
          </div>

          {/* Core Covers */}
          <div>
            <h4 className={styles.colTitle}>Business Covers</h4>
            <ul className={styles.linkList}>
              <li className={styles.linkItem}>
                <a href="#what-we-cover">Group Mediclaim (GMC / GPA / GTL)</a>
              </li>
              <li className={styles.linkItem}>
                <a href="#what-we-cover">Marine Insurance &amp; STOP</a>
              </li>
              <li className={styles.linkItem}>
                <a href="#what-we-cover">Fire &amp; Factory Insurance</a>
              </li>
              <li className={styles.linkItem}>
                <a href="#faq">Frequently Asked Questions</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className={styles.colTitle}>Direct Advisory Desk</h4>
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a href={whatsAppHref} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {BRAND_CONTACT.whatsappDisplay}
                </a>
              </div>
              <div className={styles.contactItem}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a href={`mailto:${BRAND_CONTACT.email}`}>{BRAND_CONTACT.email}</a>
              </div>
              <div className={styles.contactItem}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
                <a href={BRAND_CONTACT.pdfPath} target="_blank" rel="noopener noreferrer">
                  Business Insurance Overview (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.disclaimerBox}>
          <strong>Advisory Notice:</strong> Advice, comparison, and your shortlist are free. You pay
          only the insurer&apos;s premium if you decide to buy, and premiums are set directly by the
          insurer. Claim approval is the insurer&apos;s decision as per policy terms.
        </div>

        <div className={styles.divider} />

        <div className={styles.bottomBar}>
          <div>© {new Date().getFullYear()} {BRAND_CONTACT.brandName}. All rights reserved.</div>
          <div className={styles.bottomLinks}>
            <span>WhatsApp: {BRAND_CONTACT.whatsappDisplay}</span>
            <span className={styles.dot}>•</span>
            <span>No Spam Calls</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
