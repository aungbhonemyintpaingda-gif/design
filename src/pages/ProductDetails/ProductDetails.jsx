import { useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ProductGallery from '../../components/ProductGallery/ProductGallery';
import Accordion from '../../components/Accordion/Accordion';
import ProductCard from '../../components/ProductCard/ProductCard';
import Reveal from '../../components/Reveal/Reveal';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import styles from './ProductDetails.module.css';

export default function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = products.find((p) => p.slug === slug);

  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container">
        <Reveal>
          <div className={styles['not-found']}>
            <h2>Product not found</h2>
            <p style={{ color: 'var(--color-medium-gray)', margin: '8px 0 24px' }}>
              The product you are looking for doesn't exist.
            </p>
            <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
          </div>
        </Reveal>
      </div>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.gender.some((g) => product.gender.includes(g))))
    .slice(0, 4);

  const addToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addItem(product, selectedSize, selectedColor, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const buyNow = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addItem(product, selectedSize, selectedColor, 1);
    navigate('/checkout');
  };

  return (
    <main className={styles.page}>
      <div className="container">
        <Reveal>
          <div className={styles.breadcrumbs}>
            <Link to="/">Home</Link> &nbsp;/&nbsp;
            <Link to="/shop">Shop</Link> &nbsp;/&nbsp;
            <span style={{ color: 'var(--color-black)' }}>{product.name}</span>
          </div>
        </Reveal>

        <div className={styles.grid}>
          <Reveal delay={1}>
            <ProductGallery images={product.images} />
          </Reveal>
          <Reveal as="div" delay={2}>
            <div className={styles['info-category']}>
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </div>
            <h1 className={styles['info-name']}>{product.name}</h1>
            <div className={styles['info-prices']}>
              <span className={styles['info-price']}>${product.price}</span>
              {product.oldPrice && (
                <span className={styles['info-old-price']}>${product.oldPrice}</span>
              )}
            </div>
            <p className={styles['info-description']}>{product.description}</p>

            <div>
              <div className={styles['section-label']}>
                <span>Color</span>
              </div>
              <div className={styles['options-row']}>
                {product.colors.map((c) => (
                  <button
                    key={c}
                    className={`${styles['option-btn']} ${c === selectedColor ? styles.active : ''}`}
                    onClick={() => setSelectedColor(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className={styles['section-label']}>
                <span>Size</span>
                <Link to="/client-services#size-guide" className={styles['size-guide-link']}>Size Guide</Link>
              </div>
              <div className={styles['options-row']}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    className={`${styles['option-btn']} ${s === selectedSize ? styles.active : ''}`}
                    onClick={() => setSelectedSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles['cta-row']}>
              <button
                className={`btn ${added ? 'btn-secondary' : 'btn-primary'}`}
                onClick={addToCart}
              >
                {added ? 'Added to Cart ✓' : 'Add to Cart'}
              </button>
              <button className="btn btn-secondary" onClick={buyNow}>
                Buy Now
              </button>
            </div>

            <div className={styles['accordion-section']}>
              <Accordion title="Description">
                <p>{product.description}</p>
              </Accordion>
              <Accordion title="Material">
                <p>{product.material}</p>
              </Accordion>
              <Accordion title="Size & Fit">
                <p>{product.sizeFit}</p>
              </Accordion>
              <Accordion title="Shipping">
                <p>{product.shipping}</p>
              </Accordion>
              <Accordion title="Returns">
                <p>{product.returns}</p>
              </Accordion>
            </div>
          </Reveal>
        </div>

        {related.length > 0 && (
          <Reveal as="section" style={{ marginTop: 48 }} delay={1}>
            <h2 className={styles['related-title']}>You May Also Like</h2>
            <div className={styles['related-grid']}>
              {related.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i + 1, 4)}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </main>
  );
}
