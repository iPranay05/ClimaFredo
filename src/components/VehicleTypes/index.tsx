import styles from './VehicleTypes.module.css';

const vehicles = [
  {
    label: 'Full Size Bus',
    icon: (
      <svg viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="10" width="76" height="24" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="2" y="22" width="76" height="12" rx="3" fill="currentColor" fillOpacity="0.08"/>
        <circle cx="14" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="66" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="10" y="14" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="24" y="14" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="38" y="14" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="52" y="14" width="10" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="2" y="16" width="6" height="10" rx="2" fill="currentColor" fillOpacity="0.6"/>
      </svg>
    ),
  },
  {
    label: 'Mini Bus',
    icon: (
      <svg viewBox="0 0 70 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="12" width="60" height="22" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="14" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="52" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="8" y="16" width="9" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="22" y="16" width="9" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="36" y="16" width="9" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="2" y="17" width="5" height="9" rx="2" fill="currentColor" fillOpacity="0.6"/>
      </svg>
    ),
  },
  {
    label: 'Tempo Traveller',
    icon: (
      <svg viewBox="0 0 70 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4 24 L4 16 Q4 12 8 12 L50 12 Q56 12 60 18 L64 24 L64 30 Q64 32 62 32 L6 32 Q4 32 4 30 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="16" cy="34" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="52" cy="34" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="10" y="14" width="8" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="22" y="14" width="8" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="34" y="14" width="8" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
      </svg>
    ),
  },
  {
    label: 'Force Traveller',
    icon: (
      <svg viewBox="0 0 70 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 26 L6 16 Q6 11 11 11 L52 11 Q58 11 62 17 L66 26 L66 31 Q66 34 63 34 L9 34 Q6 34 6 31 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="18" cy="36" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="54" cy="36" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="12" y="14" width="8" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="24" y="14" width="8" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="36" y="14" width="8" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="6" y="16" width="5" height="9" rx="2" fill="currentColor" fillOpacity="0.5"/>
      </svg>
    ),
  },
  {
    label: 'Ambulance',
    icon: (
      <svg viewBox="0 0 70 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="14" width="52" height="20" rx="3" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M54 22 L64 22 L66 26 L66 32 L54 32 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="14" cy="36" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="58" cy="36" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <path d="M20 20 L20 28 M16 24 L24 24" stroke="#FF6B1A" strokeWidth="2" strokeLinecap="round"/>
        <rect x="30" y="18" width="16" height="12" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1"/>
      </svg>
    ),
  },
  {
    label: 'School Bus',
    icon: (
      <svg viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="10" width="76" height="24" rx="4" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="2" y="20" width="76" height="5" stroke="currentColor" strokeWidth="0" fill="#FF6B1A" fillOpacity="0.2"/>
        <circle cx="14" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="66" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="10" y="13" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="25" y="13" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="40" y="13" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="55" y="13" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.15"/>
        <rect x="2" y="14" width="7" height="10" rx="2" fill="currentColor" fillOpacity="0.5"/>
      </svg>
    ),
  },
  {
    label: 'Tourist Coach',
    icon: (
      <svg viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="8" width="76" height="26" rx="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="8" y="12" width="62" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1"/>
        <circle cx="16" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <circle cx="64" cy="36" r="5" stroke="currentColor" strokeWidth="2" fill="none"/>
        <rect x="2" y="14" width="5" height="12" rx="2" fill="currentColor" fillOpacity="0.5"/>
        <rect x="74" y="14" width="5" height="12" rx="2" fill="currentColor" fillOpacity="0.3"/>
      </svg>
    ),
  },
];

export default function VehicleTypes() {
  return (
    <section id="vehicles" className={`section ${styles.section}`} aria-labelledby="vehicles-heading">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Vehicle Coverage</span>
          <h2 id="vehicles-heading" className="section-title">
            We Cool Every Vehicle<br />
            <span style={{ color: 'var(--cf-ice)' }}>On The Road</span>
          </h2>
        </div>

        <div className={styles.grid} role="list" aria-label="Vehicle types served">
          {vehicles.map((v, i) => (
            <div key={i} className={styles.vehicle} role="listitem">
              <div className={styles.iconWrap}>{v.icon}</div>
              <span className={styles.label}>{v.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
