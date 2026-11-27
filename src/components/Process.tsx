import { PROCESS_STEPS } from '../data/insuranceData';
import styles from './Process.module.css';

export default function Process({ onOpenModal }: { onOpenModal: () => void }) {
  return (
    <section id="how-it-works" className={`section ${styles.section}`}>
      <div className="container">
        <div className="text-center">
          <h2 className={styles.title}>How It Works: 3 Simple Steps</h2>
          <p className={styles.subtitle}>
            A structured, transparent journey from your first WhatsApp message to policy issuance and
            claim support.
          </p>
        </div>

        <div className={styles.stepGrid}>
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className={styles.stepCard}>
              <div className={styles.stepHeader}>
                <span className={styles.badge}>{item.step}</span>
                <span className={styles.stepIcon}>{item.icon}</span>
              </div>
              <h3 className={styles.stepTitle}>{item.title}</h3>
              <p className={styles.stepDesc}>{item.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrapper}>
          <button type="button" className="btn-primary" onClick={onOpenModal}>
            Get My Free Business Insurance Quote →
          </button>
        </div>
      </div>
    </section>
  );
}
