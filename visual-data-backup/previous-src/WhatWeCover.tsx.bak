'use client';

import { COVERAGE_DATA, type CoverId } from '../data/insuranceData';
import styles from './WhatWeCover.module.css';

interface WhatWeCoverProps {
  selectedCovers: CoverId[];
  onToggleCover: (coverId: CoverId) => void;
  onQuoteClick: () => void;
}

export default function WhatWeCover({
  selectedCovers,
  onToggleCover,
  onQuoteClick,
}: WhatWeCoverProps) {
  return (
    <section className={`section ${styles.section}`} id="what-we-cover">
      <div className="container">
        <div className="text-center">
          <h2 className={styles.title}>What We Cover for Your Business</h2>
          <p className={styles.subtitle}>
            Three risks worry every business owner: the health of the team, the stock in the godown
            and the goods in transit. We help you cover all three in one place.
          </p>
        </div>

        <div className={styles.coverGrid}>
          {COVERAGE_DATA.map((cover) => {
            const isSelected = selectedCovers.includes(cover.id);
            return (
              <div
                key={cover.id}
                className={`glass-card ${styles.coverCard} ${
                  isSelected ? styles.coverCardSelected : ''
                }`}
              >
                <div className={styles.cardHeader}>
                  <div className={styles.checkIcon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M20 6L9 17L4 12"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className={styles.riskTag}>{cover.riskProtected}</span>
                </div>

                <h3 className={styles.coverTitle}>{cover.title}</h3>

                <ul className={styles.bulletList}>
                  {cover.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onToggleCover(cover.id)}
                  className={`${styles.selectBtn} ${isSelected ? styles.selectBtnActive : ''}`}
                >
                  {isSelected ? '✓ Included in Your Quote' : '+ Include in Quote'}
                </button>
              </div>
            );
          })}
        </div>

        <div className={styles.bottomCallout}>
          <div>
            <strong>Need all three covers under one advisor?</strong> Already have a policy? We
            compare coverage and premium honestly without pushing any single insurer.
          </div>
          <button type="button" onClick={onQuoteClick} className={`btn-primary ${styles.calloutBtn}`}>
            Get My Free Business Insurance Quote
          </button>
        </div>
      </div>
    </section>
  );
}
