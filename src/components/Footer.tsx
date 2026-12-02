import { BRAND_CONTACT, FOOTER_CONTENT } from '../data/insuranceData';
import { buildWhatsAppUrl } from '../utils/quoteLogic';
import styles from './Footer.module.css';

export default function Footer() {
  const floatingWaHref = buildWhatsAppUrl('Hi, I want a free business insurance quote.');
  const footerWaHref = buildWhatsAppUrl('Hi, I want to discuss business insurance options.');

  return (
    <>
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerGrid}>
            <div className={styles.brandCol}>
              <div className={styles.logoBadge}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BRAND_CONTACT.logoPath}
                  alt={BRAND_CONTACT.brandName}
                  className={styles.logoImg}
                />
              </div>
              <p className={styles.brandTagline}>{FOOTER_CONTENT.tagline}</p>
              <p className={styles.brandDesc}>{FOOTER_CONTENT.description}</p>
              <span className={styles.irdaiBadge}>{FOOTER_CONTENT.badge}</span>
            </div>

            <div>
              <h4 className={styles.colTitle}>Quick Links</h4>
              <ul className={styles.linkList}>
                {FOOTER_CONTENT.quickLinks.map((link) => (
                  <li key={link.href} className={styles.linkItem}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={styles.colTitle}>What We Insure</h4>
              <ul className={styles.linkList}>
                {FOOTER_CONTENT.whatWeInsure.map((item) => (
                  <li key={item} className={styles.linkItem}>
                    <a href="#products">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={styles.colTitle}>Talk to Your Advisor</h4>
              <div className={styles.contactList}>
                <div className={styles.contactItem}>
                  <span>
                    WhatsApp:{' '}
                    <a href={footerWaHref} target="_blank" rel="noopener noreferrer">
                      {BRAND_CONTACT.whatsappDisplay}
                    </a>
                  </span>
                </div>
                <div className={styles.contactItem}>
                  <span>
                    Call: <a href={BRAND_CONTACT.callHref}>{BRAND_CONTACT.callDisplay}</a>
                  </span>
                </div>
                <div className={styles.contactItem}>
                  <span>
                    Email: <a href={`mailto:${BRAND_CONTACT.email}`}>{BRAND_CONTACT.email}</a>
                  </span>
                </div>
                <div className={styles.contactItem}>
                  <span>{BRAND_CONTACT.address}</span>
                </div>
                <div className={styles.quoteBtnWrap}>
                  <a href="#quote" className={`btn-primary ${styles.footerCta}`}>
                    Get My Quote
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.disclaimerBox}>
            <strong>Advisory notice:</strong> {FOOTER_CONTENT.advisoryNotice}
          </div>

          <div className={styles.divider} />

          <div className={styles.bottomBar}>
            <p className={styles.legalNotice}>{FOOTER_CONTENT.legalNotice}</p>
            <div className={styles.copyright}>
              © 2026 {BRAND_CONTACT.brandName}. All rights reserved. ·{' '}
              <a href="#privacy">Privacy Policy</a> · <a href="#terms">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={floatingWaHref}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.floatingWa}
      >
        WhatsApp Us
      </a>
    </>
  );
}
