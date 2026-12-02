import { PRODUCT_CATEGORIES } from '../data/insuranceData';
import styles from './ProductsSection.module.css';

export default function ProductsSection({ onQuoteClick }: { onQuoteClick: () => void }) {
  return (
    <section id="products" className={`section ${styles.section}`}>
      <div className="container">
        <div className="text-center">
          <div className="section-kicker">Our products</div>
          <h2 className="section-title">Everything we offer</h2>
          <p className="section-subtitle">
            Business, employee benefit, health and motor insurance, all from one advisory desk.
          </p>
        </div>

        <div className={styles.grid}>
          {PRODUCT_CATEGORIES.map((cat) => (
            <div key={cat.title} className={`glass-card ${styles.card}`}>
              <h3 className={styles.cardTitle}>{cat.title}</h3>
              <ul className={styles.list}>
                {cat.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrapper}>
          <button type="button" onClick={onQuoteClick} className="btn-primary">
            Get a Quote for Any Product
          </button>
        </div>
      </div>
    </section>
  );
}
