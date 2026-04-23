import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { blogPosts } from '@/data/blog';
import styles from './blog.module.css';

export const metadata: Metadata = {
  title: 'Bus AC Blog — Tips, Guides & Industry News | Clima Fredo',
  description:
    'Expert articles on bus air conditioning: buying guides, maintenance tips, temperature regulations, and commercial vehicle HVAC insights from Clima Fredo\'s 30+ year experience.',
  alternates: { canonical: 'https://www.climafredo.com/blog' },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main>
        <div className={styles.top}>
          <div className="container">
            <nav aria-label="Breadcrumb">
              <ol className={styles.breadcrumb}>
                <li><Link href="/">Home</Link></li>
                <li aria-current="page">Blog</li>
              </ol>
            </nav>
            <span className="section-label" style={{ marginTop: 'var(--space-6)', display: 'block' }}>Expert Insights</span>
            <h1 className="section-title" style={{ marginBottom: 'var(--space-4)' }}>
              Bus AC Knowledge Center
            </h1>
            <p className="section-subtitle">
              Expert articles on vehicle air conditioning, maintenance guides, and industry insights from India's most experienced bus AC manufacturer.
            </p>
          </div>
        </div>

        <section className={styles.listing}>
          <div className="container">
            <div className={styles.grid} role="list" aria-label="Blog posts">
              {blogPosts.map((post, i) => (
                <article key={post.slug} className={`${styles.card} ${i === 0 ? styles.featured : ''}`} role="listitem">
                  <div className={styles.cardTop}>
                    <div className={styles.cardMeta}>
                      <span className="badge badge-ice">{post.category}</span>
                      <span className={`${styles.readTime} font-mono`}>{post.readTime}</span>
                    </div>
                    <h2 className={`font-display ${styles.cardTitle}`}>
                      <Link href={`/blog/${post.slug}`} className={styles.titleLink}>
                        {post.title}
                      </Link>
                    </h2>
                    <p className={styles.excerpt}>{post.excerpt}</p>
                  </div>
                  <div className={styles.cardFooter}>
                    <div className={styles.authorInfo}>
                      <div className={styles.avatar}>{post.author.charAt(0)}</div>
                      <div>
                        <div className={styles.authorName}>{post.author}</div>
                        <div className={`${styles.date} font-mono`}>{post.date}</div>
                      </div>
                    </div>
                    <Link href={`/blog/${post.slug}`} className={styles.readMore} aria-label={`Read full article: ${post.title}`}>
                      Read Article
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </Link>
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
