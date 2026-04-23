'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const WA_LINK = 'https://wa.me/919821340883?text=Hi%2C+I+want+to+enquire+about+Clima+Fredo+AC+units';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} role="banner">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="Clima Fredo — Home" onClick={closeMenu}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" focusable="false">
            <circle cx="14" cy="14" r="2.5" fill="#00C2E0"/>
            <line x1="14" y1="2" x2="14" y2="26" stroke="#00C2E0" strokeWidth="2" strokeLinecap="round"/>
            <line x1="2" y1="14" x2="26" y2="14" stroke="#00C2E0" strokeWidth="2" strokeLinecap="round"/>
            <line x1="5.5" y1="5.5" x2="22.5" y2="22.5" stroke="#00C2E0" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="22.5" y1="5.5" x2="5.5" y2="22.5" stroke="#00C2E0" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="14" cy="2" r="1.5" fill="#00C2E0"/>
            <circle cx="14" cy="26" r="1.5" fill="#00C2E0"/>
            <circle cx="2" cy="14" r="1.5" fill="#00C2E0"/>
            <circle cx="26" cy="14" r="1.5" fill="#00C2E0"/>
          </svg>
          <div className={styles.logoTextWrapper}>
            <span className={styles.logoText}>CLIMA <span className={styles.logoAccent}>FREDO</span></span>
            <span className={styles.logoTagline}>SINCE 1993</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.links} aria-label="Main navigation">
          <Link href="/products" className={styles.link}>Products</Link>
          <Link href="/#about" className={styles.link}>About</Link>
          <Link href="/#why-us" className={styles.link}>Why Us</Link>
          <Link href="/#contact" className={styles.link}>Contact</Link>
          <Link href="/blog" className={styles.link}>Blog</Link>
        </nav>

        {/* CTA */}
        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.ctaBtn} btn-pulse`}
          aria-label="Get a quote on WhatsApp — +91 98213 40883"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span className={styles.ctaPhone}>+91 98213 40883</span>
          <span className={styles.ctaLabel}>Get Quote</span>
        </a>

        {/* Mobile hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.open1 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.open2 : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.open3 : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className={styles.mobileLinks} aria-label="Mobile navigation">
          <Link href="/products" className={styles.mobileLink} onClick={closeMenu}>Products</Link>
          <Link href="/#about" className={styles.mobileLink} onClick={closeMenu}>About</Link>
          <Link href="/#why-us" className={styles.mobileLink} onClick={closeMenu}>Why Us</Link>
          <Link href="/#contact" className={styles.mobileLink} onClick={closeMenu}>Contact</Link>
          <Link href="/blog" className={styles.mobileLink} onClick={closeMenu}>Blog</Link>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.mobileCta} btn-pulse`}
            onClick={closeMenu}
          >
            WhatsApp Us — +91 98213 40883
          </a>
        </nav>
      </div>
    </header>
  );
}
