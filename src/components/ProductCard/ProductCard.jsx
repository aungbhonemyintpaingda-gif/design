import { Link } from 'react-router-dom';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.slug}`} className={styles.card}>
      <div className={styles['card-image-wrap']}>
        {product.sale && <span className={`${styles['card-badge']} ${styles['sale']}`}>Sale</span>}
        {product.newArrival && !product.sale && <span className={styles['card-badge']}>New</span>}
        <img
          src={product.images[0]}
          alt={product.name}
          className={styles['card-image']}
          loading="lazy"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={`${product.name} alternate`}
            className={styles['card-image-second']}
            loading="lazy"
          />
        )}
        <span className={styles['card-quick-add']}>Quick Add</span>
      </div>
      <div className={styles['card-info']}>
        <span className={styles['card-category']}>
          {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
        </span>
        <h3 className={styles['card-name']}>{product.name}</h3>
        <div className={styles['card-prices']}>
          <span className={styles['card-price']}>${product.price}</span>
          {product.oldPrice && (
            <span className={styles['card-old-price']}>${product.oldPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
