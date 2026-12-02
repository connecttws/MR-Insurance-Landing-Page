'use client';

import { useState } from 'react';
import { FAQ_ITEMS } from '../data/insuranceData';
import styles from './FAQ.module.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className={`section ${styles.section}`} id="faq">
      <div className="container">
        <div className="text-center">
          <div className="section-kicker">FAQ</div>
          <h2 className="section-title">Questions HR and finance heads ask us</h2>
          <p className="section-subtitle">
            Straight answers on process, fees, servicing and claims.
          </p>
        </div>

        <div className={styles.faqContainer}>
          {FAQ_ITEMS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`${styles.faqItem} ${isOpen ? styles.open : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className={styles.questionWrapper}>
                  <h4 className={styles.question}>{faq.question}</h4>
                  <div className={styles.icon} aria-hidden="true">
                    {isOpen ? '–' : '+'}
                  </div>
                </div>
                <div className={styles.answerWrapper}>
                  <p className={styles.answer}>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
