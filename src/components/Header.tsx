'use client';

import { useState } from 'react';
import { BRAND_CONTACT, NAV_ITEMS } from '../data/insuranceData';
import styles from './Header.module.css';

interface HeaderProps {
  onQuoteClick: () => void;
}

export default function Header({ onQuoteClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleQuoteClick = () => {
    setMobileMenuOpen(false);
    onQuoteClick();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <a
          href="#top"
          className={styles.logoLink}
          aria-label={BRAND_CONTACT.brandName}
          onClick={() => setMobileMenuOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND_CONTACT.logoPath}
            alt={BRAND_CONTACT.brandName}
            className={styles.logoImg}
          />
        </a>

        <nav aria-label="Primary navigation">
          <ul className={styles.navMenu}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.ctaDesktop}>
          <button type="button" onClick={handleQuoteClick} className={`btn-primary ${styles.ctaBtn}`}>
            Get Free Quote
          </button>
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={styles.navLink}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <button type="button" onClick={handleQuoteClick} className={`btn-primary ${styles.ctaBtn}`}>
            Get Free Quote
          </button>
        </div>
      )}
    </header>
  );
}
