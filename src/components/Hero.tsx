'use client';

import { useState } from 'react';
import { BRAND_CONTACT, PROOF_METRICS } from '../data/insuranceData';
import { buildWhatsAppUrl } from '../utils/quoteLogic';
import styles from './Hero.module.css';

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  const [videoActivated, setVideoActivated] = useState(false);

  const whatsAppHref = buildWhatsAppUrl(
    `Hello ${BRAND_CONTACT.brandName}, I would like free advice on business insurance (Group Mediclaim, Marine, or Fire).`
  );

  return (
    <section id="top" className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <div className={styles.brandEyebrow}>M R INSURANCE SOLUTIONS</div>

          <h1 className="animate-fade-in-up">
            <span className={styles.titleMain}>
              Free, Honest Insurance Advice for Your Business:{' '}
              <span className={styles.highlight}>Group Mediclaim, Marine and Fire</span>
            </span>
          </h1>

          {/* VSL Video Container matching Money_Heights_Page */}
          <div className={`${styles.videoContainerWrapper} animate-fade-in-up`} style={{ animationDelay: '0.15s' }}>
            <div className={styles.videoContainer}>
              <div
                className={styles.videoPlaceholder}
                role="button"
                tabIndex={0}
                aria-label="Play VSL Video"
                onClick={() => setVideoActivated((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setVideoActivated((prev) => !prev);
                  }
                }}
              >
                <div className={styles.playButton}>
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
                  </svg>
                </div>
                <p className={styles.videoLabel}>VSL Video: Place the Video Here</p>
                <p className={styles.videoSubLabel}>
                  {videoActivated
                    ? 'Ready for your advisor briefing video embed (YouTube / Vimeo / Wistia / MP4)'
                    : 'How we protect your team, goods in transit & godown/factory'}
                </p>
              </div>
            </div>
          </div>

          <p className={`${styles.heroSubtext} animate-fade-in-up`} style={{ animationDelay: '0.25s' }}>
            Tell us about your business. We compare options from <strong>all leading insurers</strong> for
            your team, your stock and your godown or factory, and we <strong>stand by you at claim time</strong>.
            Free consultation on WhatsApp. <strong>No spam calls.</strong>
          </p>

          <div className={`${styles.ctaGroup} animate-fade-in-up`} style={{ animationDelay: '0.35s' }}>
            <button type="button" className={`btn-primary ${styles.heroCtaBtn}`} onClick={onOpenModal}>
              Get My Free Business Insurance Quote
            </button>
          </div>

          {/* Feature Strip under CTA */}
          <div className={`${styles.featuresStrip} animate-fade-in-up`} style={{ animationDelay: '0.4s' }}>
            <span className={styles.featureItem}>
              <span className={styles.featureCheck}>✓</span> Free Consultation on WhatsApp
            </span>
            <span className={styles.featureItem}>
              <span className={styles.featureCheck}>✓</span> No Spam Calls
            </span>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.featureWhatsapp}
            >
              WhatsApp: {BRAND_CONTACT.whatsappDisplay}
            </a>
          </div>

          {/* 4-Metric Proof Grid */}
          <div className={styles.metricsGrid} aria-label="Advisory Credentials">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.value} className={`glass-card ${styles.metricCard}`}>
                <p className={styles.metricValue}>{metric.value}</p>
                <p className={styles.metricLabel}>{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative background glow orbs matching Money_Heights_Page */}
      <div className={styles.glowOrb1} />
      <div className={styles.glowOrb2} />
    </section>
  );
}
