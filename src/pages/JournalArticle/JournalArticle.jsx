import { Link, useParams } from 'react-router-dom';
import JournalCard from '../../components/JournalCard/JournalCard';
import { articles } from '../../data/articles';
import styles from './JournalArticle.module.css';

export default function JournalArticle() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <main className="container">
        <div className={styles['not-found']}>
          <h2 style={{ marginBottom: 12 }}>Article not found</h2>
          <p style={{ color: 'var(--color-medium-gray)', marginBottom: 32 }}>
            The story you are looking for may have been moved.
          </p>
          <Link to="/journal" className="btn btn-primary">Back to Journal</Link>
        </div>
      </main>
    );
  }

  const related = articles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <Link to="/journal" className={styles.back}>
          ← Back to Journal
        </Link>
        <div className={styles.meta}>
          <span>{article.category}</span>
          <span>·</span>
          <span>{article.date}</span>
        </div>
        <h1 className={styles.title}>{article.title}</h1>
      </article>

      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 40px' }} className="wrap">
        <div className={styles['hero-image']}>
          <img src={article.image} alt={article.title} />
        </div>
      </div>

      <div className={styles.content}>
        {article.content.map((block, i) => {
          if (block.type === 'paragraph') {
            return <p key={i}>{block.text}</p>;
          }
          if (block.type === 'heading') {
            return <h2 key={i}>{block.text}</h2>;
          }
          if (block.type === 'image') {
            return (
              <figure key={i}>
                <img src={block.image} alt={block.caption || ''} />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </figure>
            );
          }
          if (block.type === 'quote') {
            return (
              <blockquote key={i} className={styles.quote}>
                {block.text}
              </blockquote>
            );
          }
          return null;
        })}
      </div>

      {related.length > 0 && (
        <section className={styles['related-section']}>
          <h2 className={styles['related-title']}>Related Articles</h2>
          <div className={styles['related-grid']}>
            {related.map((a) => (
              <JournalCard key={a.id} article={a} />
            ))}
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 768px) {
          .wrap { padding: 0 20px !important; }
        }
      `}</style>
    </main>
  );
}
