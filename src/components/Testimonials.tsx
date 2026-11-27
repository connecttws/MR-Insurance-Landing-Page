import { TESTIMONIALS } from '../data/insuranceData';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="text-center">
          <h2 className={styles.title}>What Our Clients Say</h2>
          <p className={styles.subtitle}>
            Real feedback from clients who trusted M R Insurance Solutions with their coverage decisions.
          </p>
        </div>

        <div className={styles.testimonialGrid}>
          {TESTIMONIALS.map((review, index) => (
            <div key={index} className={`glass-card ${styles.testimonialCard}`}>
              <div className={styles.stars} aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <p className={styles.quote}>&ldquo;{review.quote}&rdquo;</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{review.author.charAt(0)}</div>
                <div>
                  <h4 className={styles.name}>{review.author}</h4>
                  <p className={styles.location}>{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
