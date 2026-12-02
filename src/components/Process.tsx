import { PROCESS_STEPS } from '../data/insuranceData';
import styles from './Process.module.css';

export default function Process() {
  return (
    <section id="how" className={`section ${styles.section}`}>
      <div className="container">
        <div className="text-center">
          <div className="section-kicker">How it works</div>
          <h2 className="section-title">From first message to claim support</h2>
          <p className="section-subtitle">A clear process with one point of contact.</p>
        </div>

        <div className={styles.stepGrid}>
          {PROCESS_STEPS.map((item) => (
            <div key={item.stepNumber} className={`glass-card ${styles.stepCard}`}>
              <div className={styles.stepNumber}>{item.stepNumber}</div>
              <h3 className={styles.stepTitle}>{item.title}</h3>
              <p className={styles.stepDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
