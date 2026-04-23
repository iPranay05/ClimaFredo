import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={`section ${styles.section}`} aria-labelledby="about-heading">
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Pull Quote */}
          <div className={styles.quoteBlock}>
            <span className="section-label">About Us</span>
            <blockquote className={`${styles.pullQuote} font-display`}>
              "Since 1993, we have kept lakhs of passengers cool across the country."
            </blockquote>
            <div className="divider-ice" />
            <div className={styles.badges}>
              <div className={styles.verifiedBadge}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  <polyline points="9 12 11 14 15 10"/>
                </svg>
                IndiaMART Verified
              </div>
              <div className={styles.verifiedBadge}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                GST Registered
              </div>
              <div className={styles.verifiedBadge}>
                <span style={{ color: '#FFB800' }}>★</span>
                4.3 Rated on IndiaMART
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className={styles.content}>
            <h2 id="about-heading" className="section-title" style={{ marginBottom: 'var(--space-6)' }}>
              Three Decades of<br />
              <span style={{ color: 'var(--cf-ice)' }}>Keeping India Cool</span>
            </h2>

            <p className={styles.para}>
              Clima Fredo Private Limited was founded in 1993 in Kalyan, Maharashtra. With over three decades of experience in vehicle air conditioning, we manufacture and supply heavy-duty AC systems for commercial vehicles of all sizes.
            </p>

            <p className={styles.para}>
              Our units are built to withstand India's climate extremes and the rigors of daily fleet operation. From state transport undertakings in Maharashtra to private tourist operators in Rajasthan, from school bus fleets in Gujarat to ambulance services in Karnataka — Clima Fredo AC units work silently across the country, keeping passengers comfortable and businesses running.
            </p>

            <p className={styles.para}>
              We operate directly from our manufacturing facility in Kalyan, ensuring factory-direct pricing without middlemen. Every unit undergoes quality checks before dispatch, and our technical team is available for post-sale support and spare parts queries.
            </p>

            {/* Details */}
            <div className={styles.details} role="list" aria-label="Company details">
              {[
                { label: 'Location', value: 'Kalyan, Maharashtra (Near Mumbai)' },
                { label: 'Founded', value: '1993 (30+ Years of Operation)' },
                { label: 'GST No.', value: '27AAGCC8025Q1Z4' },
                { label: 'Phone', value: '+91 98213 40883' },
              ].map((d) => (
                <div key={d.label} className={styles.detail} role="listitem">
                  <span className={styles.detailLabel}>{d.label}</span>
                  <span className={styles.detailValue}>{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
