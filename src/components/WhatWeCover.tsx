'use client';

import { COVERAGE_DATA, type CoverId } from '../data/insuranceData';
import styles from './WhatWeCover.module.css';

interface WhatWeCoverProps {
  selectedCovers: CoverId[];
  onToggleCover: (coverId: CoverId) => void;
  onQuoteClick: () => void;
}

function CoverIcon({ id }: { id: CoverId }) {
  if (id === 'mediclaim') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    );
  }
  if (id === 'marine') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 17l2 3h14l2-3" />
        <path d="M5 17V9l7-3 7 3v8" />
        <path d="M12 6V3" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3s5 4 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 1-5 1-8z" />
    </svg>
  );
}

export default function WhatWeCover({
  selectedCovers,
  onToggleCover,
  onQuoteClick,
}: WhatWeCoverProps) {
  return (
    <section className={`section ${styles.section}`} id="cover">
      <div className="container">
        <div className="text-center">
          <div className="section-kicker">What we cover</div>
          <h2 className="section-title">Three risks every business owner carries</h2>
          <p className="section-subtitle">
            The health of the team, the goods on the road and the stock in the godown. We handle all
            three in one place.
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
                  <div className={styles.coverIcon} aria-hidden="true">
                    <CoverIcon id={cover.id} />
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

        <div className={styles.ctaWrapper}>
          <button type="button" onClick={onQuoteClick} className="btn-primary">
            Get My Free Quote
          </button>
        </div>
      </div>
    </section>
  );
}
