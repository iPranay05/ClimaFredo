import styles from './WhyUs.module.css';

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    title: '30+ Years of Manufacturing Experience',
    desc: 'Founded in 1993, we have three decades of specialized expertise in commercial vehicle air conditioning — no other manufacturer in Kalyan matches our track record.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Rugged Units Built for Indian Road Conditions',
    desc: 'Our AC units are stress-tested for India\'s unique challenges: extreme heat (45°C+), monsoon humidity, potholed roads, and frequent door cycles in city traffic.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Serving Fleet Operators, Schools & State Transport',
    desc: 'Our customers include private fleet operators, school bus authorities, state transport undertakings (STUs), and government ambulance departments across India.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    title: 'Fast Pan-India Delivery from Kalyan, Maharashtra',
    desc: 'Our factory-direct dispatch from Kalyan ensures 1–3 day delivery to Mumbai, Pune, and major metros. We ship to all states with established logistics partners.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    title: 'Dedicated Post-Sale Support & Spare Parts Availability',
    desc: 'We stock all spare parts for every model we\'ve ever made. No waiting for imports — same-week dispatch of compressors, coils, and electrical components.',
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className={`section ${styles.section}`} aria-labelledby="why-us-heading">
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Text */}
          <div className={styles.left}>
            <span className="section-label">Why Choose Us</span>
            <h2 id="why-us-heading" className={`section-title ${styles.heading}`}>
              Why Operators<br />Trust<br />
              <span style={{ color: 'var(--cf-ice)' }}>Clima Fredo</span>
            </h2>
            <div className="divider-ice" />
            <p className={styles.leadText}>
              We don't just sell AC units. We build long-term partnerships with fleet operators who depend on us for uninterrupted cooling — year after year.
            </p>
            <a
              href="https://wa.me/919821340883?text=Hi%2C+I+want+to+know+more+about+Clima+Fredo"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              aria-label="Talk to us on WhatsApp"
            >
              Talk to Our Team
            </a>
          </div>

          {/* Right: Features */}
          <div className={styles.right}>
            <ul className={styles.features} role="list">
              {features.map((feat, i) => (
                <li key={i} className={styles.feature} role="listitem">
                  <div className={styles.featureIcon} aria-hidden="true">
                    {feat.icon}
                  </div>
                  <div className={styles.featureText}>
                    <h3 className={styles.featureTitle}>{feat.title}</h3>
                    <p className={styles.featureDesc}>{feat.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
