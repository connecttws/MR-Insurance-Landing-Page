'use client';

import { useState } from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  onQuoteClick: () => void;
}

const NAV_ITEMS = [
  { label: 'What We Cover', href: '#what-we-cover' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'FAQ', href: '#faq' },
];

export default function Header({ onQuoteClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleQuoteClick = () => {
    setMobileMenuOpen(false);
    onQuoteClick();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        <a href="#top" className={styles.logo} onClick={() => setMobileMenuOpen(false)}>
          M R <span className={styles.logoAccent}>Insurance Solutions</span>
        </a>

        {/* Desktop Nav */}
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

        {/* Desktop Right CTA */}
        <div className={styles.ctaDesktop}>
          <button type="button" onClick={handleQuoteClick} className={`btn-primary ${styles.ctaBtn}`}>
            Get Free Quote
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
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

      {/* Mobile Menu Drawer */}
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
            Get My Free Business Insurance Quote
          </button>
        </div>
      )}
    </header>
  );
}
