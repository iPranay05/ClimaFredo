'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

const WA_LINK = 'https://wa.me/919821340883?text=Hi%2C+I+want+to+enquire+about+Clima+Fredo+AC+units';

const SNOWFLAKES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 7.3 + 3) % 100}%`,
  delay: `${(i * 0.8) % 7}s`,
  duration: `${8 + (i % 5) * 2}s`,
  size: `${10 + (i % 3) * 4}px`,
}));

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.querySelectorAll('[data-reveal]').forEach((el, i) => {
            (el as HTMLElement).style.animationDelay = `${i * 0.12}s`;
            el.classList.add('visible');
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${styles.hero} grid-texture diagonal-texture`}
      id="main-content"
      aria-label="Hero — India's Most Trusted Bus Air Conditioning Solutions"
    >
      {/* Animated snowflakes */}
      <div className={styles.snowContainer} aria-hidden="true">
        {SNOWFLAKES.map((flake) => (
          <span
            key={flake.id}
            className="snowflake"
            style={{
              left: flake.left,
              top: '-20px',
              fontSize: flake.size,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Ice gradient overlay */}
      <div className={styles.gradientOverlay} aria-hidden="true" />

      {/* Image Block moved outside container to bleed out on right */}
      <div className={`${styles.imageBlock} reveal`} data-reveal>
        <div className={styles.imageGlow} aria-hidden="true" />
        
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.textBlock}>
          {/* Angular floating badge */}
          <div className={`${styles.badge} reveal`} data-reveal>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="7" stroke="#FF6B1A" strokeWidth="1.5"/>
              <text x="8" y="12" textAnchor="middle" fill="#FF6B1A" fontSize="9" fontFamily="monospace" fontWeight="bold">★</text>
            </svg>
            <span>EST. 1993 · 30+ YEARS OF COOLING EXCELLENCE</span>
          </div>

          <h1 className={`${styles.headline} reveal font-display`} data-reveal>
            <span className={styles.headlineSmall}>India's Most Trusted</span>
            <span className={styles.iceText}>BUS AIR CONDITIONING</span>
            <span className={styles.headlineSmall}>Solutions</span>
          </h1>

          <p className={`${styles.sub} reveal`} data-reveal>
            Manufacturing heavy-duty AC units for buses, tempo travellers,
            ambulances &amp; fleet vehicles since 1993. Serving operators across India.
          </p>

          <div className={`${styles.ctas} reveal`} data-reveal>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-primary btn-pulse ${styles.ctaPrimary}`}
              aria-label="Get a quote on WhatsApp"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Get a Quote on WhatsApp
            </a>
            <Link href="/products" className={`btn btn-outline ${styles.ctaSecondary}`}>
              View Products
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className={`${styles.trustRow} reveal`} data-reveal>
            <div className={styles.trustItem}>
              <span className={styles.trustNum}>500+</span>
              <span className={styles.trustLabel}>Units Installed</span>
            </div>
            <div className={styles.trustDivider} aria-hidden="true" />
            <div className={styles.trustItem}>
              <span className={styles.trustNum}>15+</span>
              <span className={styles.trustLabel}>Vehicle Types</span>
            </div>
            <div className={styles.trustDivider} aria-hidden="true" />
            <div className={styles.trustItem}>
              <span className={styles.trustNum}>4.3★</span>
              <span className={styles.trustLabel}>IndiaMART Rating</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollDot} />
      </div>
    </section>
  );
}
