import { GETTING_STARTED_CARDS } from '../data/insuranceData';
import styles from './GettingStarted.module.css';

export default function GettingStarted() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="text-center">
          <div className="section-kicker">Getting started</div>
          <h2 className="section-title">What we need to prepare your comparison</h2>
          <p className="section-subtitle">
            A short list that helps us give you an accurate quote the first time.
          </p>
        </div>

        <div className={styles.grid}>
          {GETTING_STARTED_CARDS.map((card) => (
            <div key={card.title} className={`glass-card ${styles.card}`}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <ul className={styles.list}>
                {card.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
