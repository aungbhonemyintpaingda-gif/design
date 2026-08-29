import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { useCart } from '../../context/CartContext';
import { products } from '../../data/products';
import styles from './Cart.module.css';

const featured = products.filter((p) => p.featured).slice(0, 4);

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, shipping, total } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <main className={`${styles.page} container`}>
        <h1 className={styles.title}>Your Cart</h1>
        <div className={styles.empty}>
          <div className={styles['empty-title']}>Your Cart is Empty</div>
          <p className={styles['empty-desc']}>
            There are currently no items in your cart.
          </p>
          <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
        </div>
        <div className={styles['featured-section']}>
          <h2 className="section-title">Featured Collection</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '32px 24px',
            }}
            className="related-grid-wrap"
          >
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 1024px) {
            .related-grid-wrap { grid-template-columns: repeat(2, 1fr) !important; gap: 24px 14px !important; }
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className={`${styles.page} container`}>
      <h1 className={styles.title}>Your Cart</h1>
      <div className={styles.grid}>
        <div>
          <div className={styles.items}>
            {items.map((item) => (
              <div key={item.id} className={styles.item}>
                <Link to={`/product/${item.slug}`} className={styles['item-image-wrap']}>
                  <img src={item.image} alt={item.name} className={styles['item-image']} />
                </Link>
                <div>
                  <div className={styles['item-category']}>
                    {item.category || 'Clothing'}
                  </div>
                  <Link to={`/product/${item.slug}`}>
                    <div className={styles['item-name']}>{item.name}</div>
                  </Link>
                  <div className={styles['item-meta']}>Color: {item.color}</div>
                  <div className={styles['item-meta']}>Size: {item.size}</div>
                  <div className={styles['qty-wrap']}>
                    <button
                      className={styles['qty-btn']}
                      aria-label="Decrease"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span className={styles['qty-num']}>{item.quantity}</span>
                    <button
                      className={styles['qty-btn']}
                      aria-label="Increase"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className={styles['item-right']}>
                  <div className={styles['item-price']}>
                    ${(item.price * item.quantity).toFixed(0)}
                  </div>
                  <button
                    className={styles['remove-btn']}
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside className={styles.summary}>
          <div className={styles['summary-title']}>Order Summary</div>
          <div className={styles['summary-row']}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(0)}</span>
          </div>
          <div className={styles['summary-row']}>
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(0)}`}</span>
          </div>
          <div className={`${styles['summary-row']} ${styles['label-lg']}`}>
            <span>Total</span>
            <span>${total.toFixed(0)}</span>
          </div>
          <button
            className="btn btn-primary btn-block"
            onClick={() => navigate('/checkout')}
          >
            Checkout
          </button>
          <div style={{ marginTop: 16, textAlign: 'center' }}>
            <Link
              to="/shop"
              style={{ fontSize: 12, color: 'var(--color-dark-gray)', textDecoration: 'underline' }}
            >
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
