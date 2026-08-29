import { Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import Newsletter from '../../components/Newsletter/Newsletter';
import { products } from '../../data/products';
import { homeHero, editorialLeft } from '../../assets/images/home';
import styles from './Home.module.css';

const featured = products.filter((p) => p.featured).slice(0, 4);
const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <img src={homeHero} alt="Essential 2026 collection" className={styles['hero-image']} />
        <div className={styles['hero-overlay']} />
        <div className={styles['hero-content']}>
          <div className={styles['hero-eyebrow']}>New Season</div>
          <h1 className={styles['hero-title']}>Essential 2026</h1>
          <p className={styles['hero-subtitle']}>
            Contemporary silhouettes designed for everyday movement.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Shop Collection
          </Link>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <h2 className="section-title">Featured</h2>
          <div className={styles['section-grid']}>
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className={styles.editorial}>
            <div className={styles['editorial-image-wrap']}>
              <img src={editorialLeft} alt="The New Essential" className={styles['editorial-image']} />
            </div>
            <div className={styles['editorial-text']}>
              <div className={styles['editorial-eyebrow']}>Editorial</div>
              <h2 className={styles['editorial-title']}>The New Essential</h2>
              <p className={styles['editorial-desc']}>
                Designed around simplicity, proportion and everyday movement.
                Pieces that work as hard as you do.
              </p>
              <Link to="/shop" className={styles['editorial-link']}>
                Explore Collection →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className={styles['view-all']}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>New Arrivals</h2>
            <Link to="/shop?cat=new-arrivals" className={styles['view-all-link']}>
              View All →
            </Link>
          </div>
          <div className={styles['section-grid']}>
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className={styles['brand-section']}>
        <h2 className={styles['brand-title']}>
          Less Noise.<br />Better Design.
        </h2>
        <p className={styles['brand-sub']}>Clothing designed with intention.</p>
      </section>

      <Newsletter />
    </main>
  );
}
