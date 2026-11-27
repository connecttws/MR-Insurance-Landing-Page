import styles from './AboutPartners.module.css';

export default function AboutPartners({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.aboutBlock}>
          <span className={styles.badge}>Unbiased Multi-Insurer Comparison</span>
          <h2 className={styles.aboutTitle}>Partnered with Leading Insurers</h2>

          <p className={styles.leadText}>
            We work with leading <strong>general, health and life insurers</strong>, so you can
            compare real options and choose the policy that fits your business.
          </p>

          <p className={styles.bodyText}>
            Instead of pushing one company&apos;s plan, we compare coverage terms, exclusions, and
            premiums side by side and explain the best 2-3 options in plain language on WhatsApp.
          </p>

          <div className={styles.partnersGrid}>
            <div className={styles.partnerBadge}>
              <span className={styles.partnerBadgeDot} />
              <span>
                <strong>Leading General Insurers</strong> · Marine &amp; Fire
              </span>
            </div>
            <div className={styles.partnerBadge}>
              <span className={styles.partnerBadgeDot} />
              <span>
                <strong>Leading Health Insurers</strong> · Group Mediclaim
              </span>
            </div>
            <div className={styles.partnerBadge}>
              <span className={styles.partnerBadgeDot} />
              <span>
                <strong>Leading Life Insurers</strong> · Group Term Life (GTL)
              </span>
            </div>
          </div>

          <div className={styles.ctaRow}>
            <button type="button" className="btn-primary" onClick={onOpenModal}>
              Get My Free Business Insurance Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
