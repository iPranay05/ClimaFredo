import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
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
              <span className={styles.logoText}>CLIMA <span className={styles.logoAccent}>FREDO</span></span>
            </div>
            <p className={styles.tagline}>Keeping India's Buses Cool Since 1993</p>
            <p className={styles.gst}>
              <span className="font-mono" style={{ fontSize: '11px', color: 'var(--cf-ice)', letterSpacing: '0.08em' }}>GST</span>
              &nbsp;27AAGCC8025Q1Z4
            </p>
          </div>

          {/* Quick Links */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Links</h3>
            <nav aria-label="Footer navigation">
              <ul className={styles.links}>
                <li><Link href="/products" className={styles.link}>All Products</Link></li>
                <li><Link href="/about" className={styles.link}>About Us</Link></li>
                <li><Link href="/#why-us" className={styles.link}>Why Choose Us</Link></li>
                <li><Link href="/contact" className={styles.link}>Contact</Link></li>
                <li><Link href="/blog" className={styles.link}>Blog</Link></li>
              </ul>
            </nav>
          </div>

          {/* Products */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Products</h3>
            <ul className={styles.links}>
              <li><Link href="/products/cf270-bus-ac" className={styles.link}>CF270 Bus AC</Link></li>
              <li><Link href="/products/cf340-bus-ac" className={styles.link}>CF340 Bus AC</Link></li>
              <li><Link href="/products/tempo-traveller-ac" className={styles.link}>Tempo Traveller AC</Link></li>
              <li><Link href="/products/ambulance-ac" className={styles.link}>Ambulance AC</Link></li>
              <li><Link href="/products/mini-bus-ac" className={styles.link}>Mini Bus AC</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Contact</h3>
            <div className={styles.contactDetails}>
              <a href="tel:+919821340883" className={styles.contactItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.44 2.5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                +91 98213 40883
              </a>
              <p className={styles.contactItem}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Kalyan, Thane,<br />Maharashtra 421306
              </p>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {currentYear} Clima Fredo Private Limited. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Bus AC Manufacturer · Kalyan, Maharashtra · Est. 1993
          </p>
        </div>
      </div>
    </footer>
  );
}
