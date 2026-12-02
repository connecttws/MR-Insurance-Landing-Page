import { HR_FEATURES } from '../data/insuranceData';
import styles from './HrTeams.module.css';

export default function HrTeams() {
  return (
    <section className={`section ${styles.section}`} id="hr">
      <div className="container">
        <div className="text-center">
          <div className="section-kicker">For HR, Finance and Admin teams</div>
          <h2 className="section-title">Built for the way corporate teams work</h2>
          <p className="section-subtitle">
            Your employees should not have to chase anyone. We take the day-to-day insurance work
            off your desk.
          </p>
        </div>

        <div className={styles.grid}>
          {HR_FEATURES.map((item) => (
            <div key={item.title} className={`glass-card ${styles.card}`}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
