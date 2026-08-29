import JournalCard from '../../components/JournalCard/JournalCard';
import { articles } from '../../data/articles';
import styles from './Journal.module.css';

export default function Journal() {
  const featuredArticle = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a.id !== featuredArticle.id);

  return (
    <main className={`${styles.page} container`}>
      <h1 className={styles['page-title']}>Journal</h1>
      {featuredArticle && (
        <div className={styles.featured}>
          <JournalCard article={featuredArticle} featured />
        </div>
      )}
      <div className={styles['articles-grid']}>
        {rest.map((a) => (
          <JournalCard key={a.id} article={a} />
        ))}
      </div>
    </main>
  );
}
