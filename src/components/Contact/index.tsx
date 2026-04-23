import styles from './Contact.module.css';

const WA_LINK = 'https://wa.me/919821340883?text=Hi%2C+I+want+to+enquire+about+Clima+Fredo+AC+units';

export default function Contact() {
  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.gradientBg} aria-hidden="true" />

      <div className="container">
        <div className={styles.inner}>
          <div className={styles.header}>
            <span className="section-label" style={{ color: 'rgba(0,194,224,0.8)' }}>Get In Touch</span>
            <h2 id="contact-heading" className={`font-display ${styles.heading}`}>
              Get a Quote Today
            </h2>
            <p className={styles.sub}>
              Call or WhatsApp us directly — we respond fast. Our team is available Monday–Saturday, 9 AM to 6 PM IST.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className={styles.ctas}>
            <a
              href="tel:+919821340883"
              className={`btn ${styles.callBtn}`}
              aria-label="Call Clima Fredo at +91 98213 40883"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.44 2.5h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.75, fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>CALL NOW</div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>+91 98213 40883</div>
              </div>
            </a>

            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-whatsapp btn-pulse ${styles.waBtn}`}
              aria-label="WhatsApp enquiry to Clima Fredo"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <div>
                <div style={{ fontSize: '12px', opacity: 0.85, fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>WHATSAPP ENQUIRY</div>
                <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>Send us a Message</div>
              </div>
            </a>
          </div>

          {/* Address + Map */}
          <div className={styles.addressBlock}>
            <div className={styles.addressInfo}>
              <h3 className={styles.addressTitle}>Factory & Office Address</h3>
              <address className={styles.address} style={{ fontStyle: 'normal' }}>
                <p>
                  <strong>Clima Fredo Private Limited</strong><br />
                  Shop No 5, Prayag Colony,<br />
                  Kailash Nagar, Katemanivali, Hanuman Nagar,<br />
                  Thane, Kalyan — 421306,<br />
                  Maharashtra, India
                </p>
              </address>
              <div className={styles.addressMeta}>
                <div className={styles.metaItem}>
                  <span className={`${styles.metaLabel} font-mono`}>GST</span>
                  <span className={styles.metaValue}>27AAGCC8025Q1Z4</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={`${styles.metaLabel} font-mono`}>HOURS</span>
                  <span className={styles.metaValue}>Mon–Sat, 9:00 AM – 6:00 PM</span>
                </div>
              </div>
            </div>

            <div className={styles.mapWrap}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.4070324439745!2d73.14549377498123!3d19.22108468201359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7953fa6cf505d%3A0x121f5857f925001a!2sPranay%20Enterprises!5e0!3m2!1sen!2sin!4v1776948942135!5m2!1sen!2sin"
                title="Clima Fredo location in Kalyan, Maharashtra"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className={styles.map}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
