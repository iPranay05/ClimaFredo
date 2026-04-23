import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products } from '@/data/products';
import styles from './products.module.css';

export const metadata: Metadata = {
  title: 'All Bus AC Products | Clima Fredo Pvt Ltd',
  description:
    'Browse Clima Fredo\'s complete range of bus air conditioners for full-size buses, mini buses, tempo travellers, ambulances, and more. Factory-direct pricing from Kalyan, Maharashtra.',
  alternates: { canonical: 'https://www.climafredo.com/products' },
};

const WA_BASE = 'https://wa.me/919821340883?text=Hi%2C+I+want+to+enquire+about+';

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <div className="container">
            <nav aria-label="Breadcrumb">
              <ol className={styles.breadcrumbList}>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">Products</li>
              </ol>
            </nav>
          </div>
        </div>

        <section className={styles.hero}>
          <div className="container">
            <span className="section-label">Our Range</span>
            <h1 className={`section-title ${styles.h1}`}>
              Bus AC Products &<br />
              <span style={{ color: 'var(--cf-blue)' }}>Commercial Vehicle AC Units</span>
            </h1>
            <p className="section-subtitle">
              Factory-direct pricing. Serving fleet operators across India since 1993.
              All units shipped from Kalyan, Maharashtra.
            </p>
          </div>
        </section>

        <section className={styles.listing}>
          <div className="container">
            <div className={styles.grid} role="list" aria-label="All Clima Fredo products">
              {products.map((product) => (
                <article key={product.id} className={`card ${styles.card}`} role="listitem">
                  <div className={styles.imageWrap}>
                    <Image
                      src={product.image}
                      alt={`${product.name} — ${product.model} — Clima Fredo`}
                      width={500}
                      height={320}
                      className={styles.productImg}
                      loading="lazy"
                    />
                    <span className={styles.badge}>
                      {product.badge}
                    </span>
                    <span className={styles.vehicleBadge}>
                      {product.vehicleType}
                    </span>
                  </div>
                  <div className={styles.body}>
                    <div className={styles.headerArea}>
                      <div className={styles.titleGroup}>
                        <span className={styles.model}>
                          {product.model}
                        </span>
                        <h2 className={styles.name}>{product.name}</h2>
                      </div>
                      <div className={styles.priceGroup}>
                        <span className={styles.price}>
                          {product.priceDisplay}
                        </span>
                      </div>
                    </div>
                    
                    <p className={styles.desc}>{product.description}</p>
                    
                    <div className={styles.specs}>
                      {product.capacity && (
                        <div className={styles.spec}>
                          <span className={styles.specLabel}>Capacity</span><span className={styles.specVal}>{product.capacity}</span>
                        </div>
                      )}
                      <div className={styles.spec}>
                        <span className={styles.specLabel}>Dimensions</span><span className={styles.specVal}>{product.dimensions}</span>
                      </div>
                      {product.weight && (
                        <div className={styles.spec}>
                          <span className={styles.specLabel}>Weight</span><span className={styles.specVal}>{product.weight}</span>
                        </div>
                      )}
                    </div>
                    <div className={styles.actions}>
                      <a
                        href={`${WA_BASE}${encodeURIComponent(product.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.waBtn}
                        aria-label={`Enquire about ${product.name} on WhatsApp`}
                      >
                        Enquire on WhatsApp
                      </a>
                      <Link href={`/products/${product.slug}`} className={styles.detailLink} aria-label={`View full details for ${product.name}`}>
                        Full Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
