import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products, getProductBySlug } from '@/data/products';
import { generateProductSchema } from '@/lib/schema';
import styles from './product.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} | ${product.priceDisplay} | Clima Fredo`,
    description: `${product.description} Starting at ${product.priceDisplay}. ${product.capacity ? `Capacity: ${product.capacity}.` : ''} Dimensions: ${product.dimensions}. Call +91 98213 40883 for enquiry.`,
    alternates: { canonical: `https://www.climafredo.com/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | Clima Fredo`,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

const WA_BASE = 'https://wa.me/919821340883?text=Hi%2C+I+want+to+enquire+about+';

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const schema = generateProductSchema({
    name: product.name,
    description: product.description,
    model: product.model,
    price: product.price,
  });

  const related = products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main>
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <div className="container">
            <ol className={styles.breadcrumbList}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li aria-current="page">{product.name}</li>
            </ol>
          </div>
        </nav>

        {/* Hero */}
        <section className={styles.productHero}>
          <div className="container">
            <div className={styles.heroGrid}>
              <div className={styles.imageCol}>
                <div className={styles.imageWrap}>
                  <Image
                    src={product.image}
                    alt={`${product.name} — Clima Fredo ${product.model}`}
                    width={600}
                    height={420}
                    priority
                    className={styles.heroImg}
                  />
                  <span className="badge" style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '12px' }}>
                    {product.badge}
                  </span>
                </div>
              </div>

              <div className={styles.detailCol}>
                <span className="badge badge-ice" style={{ width: 'fit-content', marginBottom: 'var(--space-4)' }}>
                  {product.vehicleType}
                </span>
                <h1 className={`font-display ${styles.productTitle}`}>{product.name}</h1>
                <div className={styles.modelLine}>
                  <span className="font-mono" style={{ color: 'var(--cf-ice)', fontSize: '13px', letterSpacing: '0.1em' }}>
                    MODEL: {product.model}
                  </span>
                </div>

                <div className={styles.priceBlock}>
                  <span className={`font-mono ${styles.price}`}>{product.priceDisplay}</span>
                  <span className={styles.priceNote}>+ GST · Ex-Kalyan, Maharashtra</span>
                </div>

                {/* Quick specs */}
                <div className={styles.quickSpecs}>
                  {product.specs.slice(1, 5).map((spec) => (
                    <div key={spec.label} className={styles.quickSpec}>
                      <span className={styles.qsLabel}>{spec.label}</span>
                      <span className={styles.qsVal}>{spec.value}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <div className={styles.ctaBlock}>
                  <a
                    href={`${WA_BASE}${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-pulse"
                    style={{ width: '100%', justifyContent: 'center', minHeight: '56px', fontSize: '1rem' }}
                    aria-label={`Enquire about ${product.name} on WhatsApp`}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Enquire on WhatsApp — Get Best Price
                  </a>
                  <a
                    href="tel:+917942662049"
                    className="btn btn-outline"
                    style={{ width: '100%', justifyContent: 'center' }}
                    aria-label="Call +91 79426 62049"
                  >
                    Call +91 79426 62049
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Details */}
        <section className={styles.details}>
          <div className="container">
            <div className={styles.detailsGrid}>
              {/* Description */}
              <div className={styles.descSection}>
                <h2 className={`font-display ${styles.sectionTitle}`}>Product Description</h2>
                <div className={styles.longDesc}>
                  {product.longDescription.split('\n\n').map((para, i) => {
                    if (para.startsWith('# ') || para.startsWith('## ')) return null;
                    return <p key={i}>{para}</p>;
                  })}
                </div>

                <h2 className={`font-display ${styles.sectionTitle}`} style={{ marginTop: 'var(--space-8)' }}>
                  Key Features
                </h2>
                <ul className={styles.featureList} role="list">
                  {product.features.map((f, i) => (
                    <li key={i} className={styles.featureItem}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: 'var(--cf-ice)', flexShrink: 0 }} aria-hidden="true">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specs Table */}
              <div className={styles.specsSection}>
                <h2 className={`font-display ${styles.sectionTitle}`}>Technical Specifications</h2>
                <div className={styles.specsTable} role="table" aria-label={`${product.name} specifications`}>
                  {product.specs.map((spec) => (
                    <div key={spec.label} className={styles.specRow} role="row">
                      <span className={styles.specLabel} role="cell">{spec.label}</span>
                      <span className={`${styles.specValue} font-mono`} role="cell">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className={styles.related}>
          <div className="container">
            <h2 className={`font-display ${styles.sectionTitle}`}>Related Products</h2>
            <div className={styles.relatedGrid} role="list">
              {related.map((p) => (
                <article key={p.id} className={`card ${styles.relatedCard}`} role="listitem">
                  <Image
                    src={p.image}
                    alt={p.name}
                    width={300}
                    height={200}
                    className={styles.relatedImg}
                    loading="lazy"
                  />
                  <div style={{ padding: 'var(--space-4)' }}>
                    <div className="font-mono" style={{ fontSize: '10px', color: 'var(--cf-ice)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 'var(--space-1)' }}>{p.model}</div>
                    <h3 className="font-display" style={{ fontSize: 'var(--text-base)', fontWeight: 700, color: 'var(--cf-white)', marginBottom: 'var(--space-3)' }}>{p.name}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="font-mono" style={{ fontSize: 'var(--text-sm)', fontWeight: 700, color: 'var(--cf-white)' }}>{p.priceDisplay}</span>
                      <Link href={`/products/${p.slug}`} className={styles.relatedLink}>
                        View →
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
