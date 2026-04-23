import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { blogPosts, getBlogPostBySlug } from '@/data/blog';
import styles from './post.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Clima Fredo Blog`,
    description: post.excerpt,
    alternates: { canonical: `https://www.climafredo.com/blog/${post.slug}` },
    keywords: post.keywords,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <header className={styles.header}>
          <div className="container">
            <nav aria-label="Breadcrumb">
              <ol className={styles.breadcrumb}>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li aria-current="page">{post.title}</li>
              </ol>
            </nav>
            <div className={styles.meta}>
              <span className="badge badge-ice">{post.category}</span>
              <span className={`${styles.readTime} font-mono`}>{post.readTime}</span>
            </div>
            <h1 className={`font-display ${styles.title}`}>{post.title}</h1>
            <p className={styles.excerpt}>{post.excerpt}</p>
            <div className={styles.authorRow}>
              <div className={styles.avatar}>{post.author.charAt(0)}</div>
              <div>
                <div className={styles.authorName}>{post.author}</div>
                <div className={`${styles.date} font-mono`}>{post.date}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Article Content */}
        <article className={styles.article}>
          <div className="container">
            <div className={styles.prose}>
              {post.content.split('\n\n').map((block, i) => {
                if (block.startsWith('# ')) {
                  return <h2 key={i} className="font-display">{block.slice(2)}</h2>;
                }
                if (block.startsWith('## ')) {
                  return <h3 key={i} className="font-display">{block.slice(3)}</h3>;
                }
                if (block.startsWith('- ')) {
                  return (
                    <ul key={i}>
                      {block.split('\n').filter(l => l.startsWith('- ')).map((item, j) => (
                        <li key={j}>{item.slice(2)}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.trim()) {
                  return <p key={i}>{block}</p>;
                }
                return null;
              })}
            </div>

            {/* CTA */}
            <div className={styles.cta}>
              <h2 className="font-display" style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--cf-white)', marginBottom: 'var(--space-3)' }}>
                Need Help Choosing the Right AC?
              </h2>
              <p style={{ color: 'var(--cf-steel)', marginBottom: 'var(--space-6)' }}>
                Talk to our experts on WhatsApp. 30+ years of experience helping fleet operators choose the right AC.
              </p>
              <a
                href="https://wa.me/919821340883?text=Hi%2C+I+read+your+blog+and+need+help+choosing+an+AC+unit"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                aria-label="Get AC recommendation on WhatsApp"
              >
                Get a Free Recommendation on WhatsApp
              </a>
            </div>

            {/* Related */}
            {related.length > 0 && (
              <div className={styles.related}>
                <h2 className={`font-display ${styles.relatedTitle}`}>Related Articles</h2>
                <div className={styles.relatedGrid}>
                  {related.map((r) => (
                    <article key={r.slug} className={styles.relatedCard}>
                      <span className="badge badge-ice" style={{ marginBottom: 'var(--space-2)', display: 'inline-flex' }}>{r.category}</span>
                      <h3 className="font-display" style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--cf-white)', lineHeight: 1.3, marginBottom: 'var(--space-3)' }}>
                        <Link href={`/blog/${r.slug}`} style={{ transition: 'color var(--transition-fast)' }}>
                          {r.title}
                        </Link>
                      </h3>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--cf-steel)', lineHeight: 1.6 }}>{r.excerpt}</p>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
