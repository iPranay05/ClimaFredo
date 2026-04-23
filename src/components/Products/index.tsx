import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/products';
import styles from './Products.module.css';

const WA_BASE = 'https://wa.me/919821340883?text=Hi%2C+I+want+to+enquire+about+';

function ProductCard({ product }: { product: typeof products[0] }) {
  const waLink = `${WA_BASE}${encodeURIComponent(product.name)}`;

  return (
    <article className={`${styles.card} card`} aria-label={product.name}>
      <div className={styles.imageWrap}>
        <Image
          src={product.image}
          alt={`${product.name} — Clima Fredo ${product.model}`}
          width={400}
          height={260}
          className={styles.productImg}
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className={styles.badge}>{product.badge}</span>
        <span className={styles.vehicleBadge}>{product.vehicleType}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.headerArea}>
          <div className={styles.titleGroup}>
            <span className={styles.model}>{product.model}</span>
            <h3 className={styles.name}>{product.name}</h3>
          </div>
          <div className={styles.priceGroup}>
            <span className={styles.price}>{product.priceDisplay}</span>
          </div>
        </div>

        <div className={styles.specs} role="list" aria-label="Key specifications">
          {product.capacity && (
            <div className={styles.spec} role="listitem">
              <span className={styles.specLabel}>Capacity</span>
              <span className={styles.specVal}>{product.capacity}</span>
            </div>
          )}
          <div className={styles.spec} role="listitem">
            <span className={styles.specLabel}>Dimensions</span>
            <span className={styles.specVal}>{product.dimensions}</span>
          </div>
          {product.weight && (
            <div className={styles.spec} role="listitem">
              <span className={styles.specLabel}>Weight</span>
              <span className={styles.specVal}>{product.weight}</span>
            </div>
          )}
        </div>

        <div className={styles.actions}>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waBtn}
            aria-label={`Enquire about ${product.name} on WhatsApp`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Enquire on WhatsApp
          </a>
          <Link
            href={`/products/${product.slug}`}
            className={styles.detailLink}
            aria-label={`View full details for ${product.name}`}
          >
            View Details
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  return (
    <section id="products" className={`section ${styles.section}`} aria-labelledby="products-heading">
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Product Range</span>
          <h2 id="products-heading" className="section-title">Our Product Range</h2>
          <p className="section-subtitle">
            Purpose-built cooling units for every commercial vehicle type. Engineered for Indian roads.
          </p>
        </div>

        <div className={styles.grid} role="list" aria-label="Clima Fredo product range">
          {products.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <Link href="/products" className="btn btn-outline">
            View All Products & Specs
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
