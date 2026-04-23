'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './TrustBar.module.css';

const stats = [
  { value: 30, suffix: '+', label: 'Years in Business', sublabel: 'Est. 1993' },
  { value: 500, suffix: '+', label: 'Units Installed', sublabel: 'Across India' },
  { value: 15, suffix: '+', label: 'Vehicle Types Served', sublabel: 'From buses to ambulances' },
  { value: null, display: 'PAN\nINDIA', label: 'Delivery & Service', sublabel: 'Dispatch from Kalyan' },
];

function useCountUp(target: number | null, started: boolean, duration = 2000) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started || target === null) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, target, duration]);

  return count;
}

function StatItem({ stat, started }: { stat: typeof stats[0]; started: boolean }) {
  const count = useCountUp(stat.value, started);

  return (
    <div className={styles.stat} role="listitem">
      <div className={`${styles.statNum} font-mono`} aria-label={`${stat.value ?? stat.display}${stat.suffix ?? ''} ${stat.label}`}>
        {stat.display ? (
          stat.display.split('\n').map((line, i) => (
            <span key={i} style={{ display: 'block', lineHeight: 1 }}>{line}</span>
          ))
        ) : (
          <>{count}{stat.suffix}</>
        )}
      </div>
      <div className={styles.statLabel}>{stat.label}</div>
      <div className={styles.statSub}>{stat.sublabel}</div>
    </div>
  );
}

export default function TrustBar() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.trustBar} aria-label="Clima Fredo statistics">
      <div className={styles.iceTopBorder} aria-hidden="true" />
      <div className="container">
        <ul className={styles.grid} role="list">
          {stats.map((stat, i) => (
            <li key={i} className={styles.statWrap}>
              <StatItem stat={stat} started={started} />
              {i < stats.length - 1 && <div className={styles.divider} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
