import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles['footer-grid']}>
          <div>
            <div className={styles['footer-brand']}>NOIR / FORM</div>
            <p className={styles['footer-brand-desc']}>
              Contemporary silhouettes designed for everyday movement. Clothing built
              around simplicity, proportion and intentional design.
            </p>
          </div>
          <div>
            <div className={styles['footer-column-title']}>Shop</div>
            <div className={styles['footer-links']}>
              <Link to="/shop?cat=new-arrivals" className={styles['footer-link']}>New Arrivals</Link>
              <Link to="/shop?cat=men" className={styles['footer-link']}>Men</Link>
              <Link to="/shop?cat=women" className={styles['footer-link']}>Women</Link>
              <Link to="/shop?cat=outerwear" className={styles['footer-link']}>Outerwear</Link>
              <Link to="/shop?cat=sale" className={styles['footer-link']}>Sale</Link>
            </div>
          </div>
          <div>
            <div className={styles['footer-column-title']}>Company</div>
            <div className={styles['footer-links']}>
              <Link to="/about" className={styles['footer-link']}>About</Link>
              <Link to="/journal" className={styles['footer-link']}>Journal</Link>
              <Link to="/client-services" className={styles['footer-link']}>Client Services</Link>
              <Link to="/client-services#contact" className={styles['footer-link']}>Contact</Link>
            </div>
          </div>
          <div>
            <div className={styles['footer-column-title']}>Client Services</div>
            <div className={styles['footer-links']}>
              <Link to="/client-services#shipping" className={styles['footer-link']}>Shipping</Link>
              <Link to="/client-services#returns" className={styles['footer-link']}>Returns</Link>
              <Link to="/client-services#size-guide" className={styles['footer-link']}>Size Guide</Link>
              <Link to="/client-services#payment" className={styles['footer-link']}>Payment</Link>
            </div>
          </div>
        </div>
        <div className={styles['footer-bottom']}>
          <div className={styles['footer-copy']}>
            © {new Date().getFullYear()} NOIR / FORM. All rights reserved.
          </div>
          <div className={styles['footer-socials']}>
            <a href="#" className={styles['footer-link']}>Instagram</a>
            <a href="#" className={styles['footer-link']}>Pinterest</a>
            <a href="#" className={styles['footer-link']}>TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
