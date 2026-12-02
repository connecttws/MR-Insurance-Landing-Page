import { LEGAL_CONTENT } from '../data/insuranceData';
import styles from './LegalSection.module.css';

export default function LegalSection() {
  return (
    <section className={styles.legalSection} id="privacy">
      <div className="container">
        <h3 className={styles.headingFirst}>{LEGAL_CONTENT.privacyTitle}</h3>
        <p className={styles.body}>{LEGAL_CONTENT.privacyText}</p>

        <h3 className={styles.heading} id="terms">
          {LEGAL_CONTENT.termsTitle}
        </h3>
        <p className={styles.body}>{LEGAL_CONTENT.termsText}</p>
      </div>
    </section>
  );
}
