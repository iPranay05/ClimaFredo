import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Harpreet Singh',
    location: 'Bengaluru, Karnataka',
    product: 'Bus Air Conditioner',
    rating: 5,
    review:
      'Excellent quality bus AC. We installed it on our Ashok Leyland bus running the Bengaluru–Mysore route. Cooling is excellent even in peak summer. The team at Clima Fredo was very helpful during installation. Would recommend to all bus operators.',
  },
  {
    name: 'Praful',
    location: 'Nagpur, Maharashtra',
    product: 'Bus Air Conditioner',
    rating: 5,
    review:
      'Very satisfied with the product. Been using Clima Fredo for our fleet of 8 buses for the past 3 years. No major issues. The AC handles Vidarbha\'s summer heat (45°C+) without any problem. Spare parts also easily available from their Kalyan office.',
  },
  {
    name: 'Kiran',
    location: 'Mumbai, Maharashtra',
    product: 'Bus Air Conditioner',
    rating: 5,
    review:
      'Best bus AC manufacturer in Maharashtra without doubt. Price is fair and quality is top class. Our Mumbai-Goa tourist bus runs daily and the AC never gave any trouble in 2 years. Post-sale support is also very good.',
  },
  {
    name: 'Sanjay Toshniwal',
    location: 'Latur, Maharashtra',
    product: 'Tempo Traveller AC',
    rating: 5,
    review:
      'Bought the CF-225 for our tempo traveller running on the Latur–Hyderabad route. Cooling is very powerful and the unit is built solid. The price was also very reasonable compared to other brands. Highly recommended for tempo traveller operators.',
  },
  {
    name: 'Meghnath Sapkota',
    location: 'Kathmandu, Nepal',
    product: 'Bus AC Unit',
    rating: 5,
    review:
      'We imported Clima Fredo AC units for our tourist buses in Nepal. The AC performs excellent even in hill conditions. Communication with the company was very professional and delivery to Nepal was smooth. Will order more units.',
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="stars" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < count ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className={`section ${styles.section}`} aria-labelledby="testimonials-heading">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Customer Reviews</span>
          <h2 id="testimonials-heading" className="section-title">
            What Our Customers Say
          </h2>
          <p className="section-subtitle">
            Real reviews from verified IndiaMART customers across India and beyond.
          </p>
        </div>

        <div className={styles.grid} role="list" aria-label="Customer testimonials">
          {testimonials.map((t, i) => (
            <article key={i} className={styles.card} role="listitem" aria-label={`Review by ${t.name}`}>
              <div className={styles.top}>
                <StarRating count={t.rating} />
                <span className={`${styles.productTag} badge badge-ice`}>{t.product}</span>
              </div>
              <blockquote className={styles.quote}>
                <p>"{t.review}"</p>
              </blockquote>
              <footer className={styles.footer}>
                <div className={styles.avatar} aria-hidden="true">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={`${styles.location} font-mono`}>{t.location}</div>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
