import { TESTIMONIALS } from '../data/insuranceData';
import styles from './Testimonials.module.css';

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className="text-center">
          <div className="section-kicker">Client feedback</div>
          <h2 className="section-title">What our clients say</h2>
          <p className="section-subtitle">
            Feedback from clients who trusted us with their coverage decisions.
          </p>
        </div>

        <div className={styles.testimonialGrid}>
          {TESTIMONIALS.map((review) => (
            <div
              key={review.author}
              className={`glass-card ${styles.testimonialCard} ${
                review.featured ? styles.featuredCard : ''
              }`}
            >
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
