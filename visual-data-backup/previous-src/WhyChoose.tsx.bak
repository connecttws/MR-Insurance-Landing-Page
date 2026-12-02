import { WHY_PILLARS } from '../data/insuranceData';
import styles from './WhyChoose.module.css';

export default function WhyChoose() {
  return (
    <section className={`section ${styles.section}`} id="why-us">
      <div className="container">
        <div className="text-center">
          <h2 className={styles.title}>Why M R Insurance Solutions?</h2>
          <p className={styles.subtitle}>Built differently. Backed by 17 years of experience.</p>
        </div>

        <div className={styles.grid}>
          {WHY_PILLARS.map((feat, idx) => (
            <div key={idx} className={`glass-card ${styles.card}`}>
              <div className={styles.iconWrapper}>{feat.icon}</div>
              <h3 className={styles.cardTitle}>{feat.title}</h3>
              <p className={styles.cardDesc}>{feat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
