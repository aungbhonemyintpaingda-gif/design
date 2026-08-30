import JournalCard from '../../components/JournalCard/JournalCard';
import Reveal from '../../components/Reveal/Reveal';
import { articles } from '../../data/articles';
import styles from './Journal.module.css';

export default function Journal() {
  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a.id !== featuredArticle.id);

  return (
    <main className={`${styles.page} container`}>
      <Reveal>
        <h1 className={styles['page-title']}>Journal</h1>
      </Reveal>
      {featuredArticle && (
        <Reveal as="div" className={styles.featured} delay={1}>
          <JournalCard article={featuredArticle} featured />
        </Reveal>
      )}
      <div className={styles['articles-grid']}>
        {rest.map((a, i) => (
          <Reveal key={a.id} delay={Math.min((i % 3) + 1, 3)}>
            <JournalCard article={a} />
          </Reveal>
        ))}
      </div>
    </main>
  );
}
