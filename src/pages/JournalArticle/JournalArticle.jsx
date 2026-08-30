import { Link, useParams } from 'react-router-dom';
import JournalCard from '../../components/JournalCard/JournalCard';
import Reveal from '../../components/Reveal/Reveal';
import { articles } from '../../data/articles';
import styles from './JournalArticle.module.css';

export default function JournalArticle() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <main className="container">
        <Reveal>
          <div className={styles['not-found']}>
            <h2 style={{ marginBottom: 12 }}>Article not found</h2>
            <p style={{ color: 'var(--color-medium-gray)', marginBottom: 32 }}>
              The story you are looking for may have been moved.
            </p>
            <Link to="/journal" className="btn btn-primary">Back to Journal</Link>
          </div>
        </Reveal>
      </main>
    );
  }

  const related = articles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  return (
    <main className={styles.page}>
      <Reveal as="article" className={styles.article}>
        <Link to="/journal" className={styles.back}>
          ← Back to Journal
        </Link>
        <div className={styles.meta}>
          <span>{article.category}</span>
          <span>·</span>
          <span>{article.date}</span>
        </div>
        <h1 className={styles.title}>{article.title}</h1>
      </Reveal>

      <Reveal style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '0 40px' }} className="wrap" delay={1}>
        <div className={styles['hero-image']}>
          <img src={article.image} alt={article.title} />
        </div>
      </Reveal>

      <div className={styles.content}>
        {article.content.map((block, i) => {
          if (block.type === 'paragraph') {
            return <Reveal as="p" key={i} delay={Math.min((i % 3) + 1, 3)}>{block.text}</Reveal>;
          }
          if (block.type === 'heading') {
            return <Reveal as="h2" key={i} delay={1}>{block.text}</Reveal>;
          }
          if (block.type === 'image') {
            return (
              <Reveal as="figure" key={i} delay={1}>
                <img src={block.image} alt={block.caption || ''} />
                {block.caption && <figcaption>{block.caption}</figcaption>}
              </Reveal>
            );
          }
          if (block.type === 'quote') {
            return (
              <Reveal as="blockquote" key={i} className={styles.quote} delay={1}>
                {block.text}
              </Reveal>
            );
          }
          return null;
        })}
      </div>

      {related.length > 0 && (
        <Reveal as="section" className={styles['related-section']}>
          <h2 className={styles['related-title']}>Related Articles</h2>
          <div className={styles['related-grid']}>
            {related.map((a, i) => (
              <Reveal key={a.id} delay={Math.min(i + 1, 3)}>
                <JournalCard article={a} />
              </Reveal>
            ))}
          </div>
        </Reveal>
      )}

      <style>{`
        @media (max-width: 768px) {
          .wrap { padding: 0 20px !important; }
        }
      `}</style>
    </main>
  );
}
