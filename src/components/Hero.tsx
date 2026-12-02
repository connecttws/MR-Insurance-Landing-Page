'use client';

import { BRAND_CONTACT, HERO_CONTENT, PROOF_METRICS } from '../data/insuranceData';
import { buildWhatsAppUrl } from '../utils/quoteLogic';
import styles from './Hero.module.css';

function extractYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return match ? match[1] : null;
}

export default function Hero({ onOpenModal }: { onOpenModal: () => void }) {
  const whatsAppHref = buildWhatsAppUrl(HERO_CONTENT.whatsappPrefill);
  const youtubeId = BRAND_CONTACT.vslUrl ? extractYouTubeId(BRAND_CONTACT.vslUrl) : null;

  return (
    <section id="top" className={styles.heroSection}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <div className={styles.brandEyebrow}>{HERO_CONTENT.eyebrow}</div>

          <h1 className="animate-fade-in-up">
            <span className={styles.titleMain}>
              {HERO_CONTENT.titlePrefix}{' '}
              <span className={styles.highlight}>{HERO_CONTENT.titleHighlight}</span>
            </span>
          </h1>

          <p className={`${styles.heroSubtext} animate-fade-in-up`} style={{ animationDelay: '0.1s' }}>
            {HERO_CONTENT.subtext}
          </p>

          <div className={`${styles.slogan} animate-fade-in-up`} style={{ animationDelay: '0.15s' }}>
            <p>
              {HERO_CONTENT.sloganFirst}{' '}
              <span className={styles.sloganHighlight}>{HERO_CONTENT.sloganHighlight}</span>
            </p>
          </div>

          <div className={`${styles.videoContainerWrapper} animate-fade-in-up`} style={{ animationDelay: '0.2s' }}>
            <div className={styles.videoContainer} id="vsl">
              {BRAND_CONTACT.vslUrl ? (
                youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}?rel=0`}
                    allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    title="M R Insurance Solutions video"
                    className={styles.videoFrame}
                  />
                ) : (
                  <video
                    src={BRAND_CONTACT.vslUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className={styles.videoFrame}
                  />
                )
              ) : (
                <div className={styles.videoPlaceholder}>
                  <div className={styles.playButton} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
                    </svg>
                  </div>
                  <p className={styles.videoLabel}>{HERO_CONTENT.vslTitle}</p>
                  <p className={styles.videoSubLabel}>{HERO_CONTENT.vslBadge}</p>
                </div>
              )}
            </div>
          </div>

          <div className={`${styles.ctaGroup} animate-fade-in-up`} style={{ animationDelay: '0.25s' }}>
            <button type="button" className={`btn-primary ${styles.heroCtaBtn}`} onClick={onOpenModal}>
              {HERO_CONTENT.primaryCta}
            </button>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappCtaBtn}
            >
              {HERO_CONTENT.secondaryCta}
            </a>
          </div>

          <div className={`${styles.featuresStrip} animate-fade-in-up`} style={{ animationDelay: '0.3s' }}>
            {HERO_CONTENT.ticks.map((tick) => (
              <span key={tick} className={styles.featureItem}>
                <span className={styles.featureCheck}>✓</span> {tick}
              </span>
            ))}
          </div>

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

      <div className={styles.glowOrb1} />
      <div className={styles.glowOrb2} />
    </section>
  );
}
