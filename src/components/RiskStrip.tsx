import { RISK_STRIP } from '../data/insuranceData';
import styles from './RiskStrip.module.css';

export default function RiskStrip() {
  return (
    <section className={styles.strip}>
      <div className="container text-center">
        <div className="section-kicker">{RISK_STRIP.kicker}</div>
        <div className={styles.chips}>
          {RISK_STRIP.chips.map((chip) => (
            <span key={chip} className={styles.chip}>
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
