import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Reveal from '../../components/Reveal/Reveal';
import { useCart } from '../../context/CartContext';
import styles from './Checkout.module.css';

function genOrderNumber() {
  const num = String(Math.floor(100000 + Math.random() * 900000));
  return `NF-${num}`;
}

export default function Checkout() {
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    country: '',
    postcode: '',
    paymentCode: '',
  });
  const [filePreview, setFilePreview] = useState(null);
  const [fileName, setFileName] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (ev) => setFilePreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const removeFile = () => {
    setFilePreview(null);
    setFileName('');
    const input = document.getElementById('payment-file');
    if (input) input.value = '';
  };

  const placeOrder = (e) => {
    e.preventDefault();
    if (!form.email || !form.firstName || !form.lastName || !form.address || !form.city || !form.country || !form.postcode) {
      alert('Please fill in all required fields');
      return;
    }
    const orderNum = genOrderNumber();
    setConfirm(orderNum);
  };

  const continueShopping = () => {
    clearCart();
    setConfirm(null);
    navigate('/shop');
  };

  if (items.length === 0 && !confirm) {
    return (
      <main className="container">
        <Reveal>
          <div className={styles['empty-page']}>
            <h2 style={{ fontSize: 24, marginBottom: 12 }}>Your cart is empty</h2>
            <p style={{ color: 'var(--color-medium-gray)', marginBottom: 32 }}>
              Add some items before checking out.
            </p>
            <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
          </div>
        </Reveal>
      </main>
    );
  }

  return (
    <main className={`${styles.page} container`}>
      <form onSubmit={placeOrder}>
        <div className={styles.grid}>
          <Reveal as="div" delay={0}>
            <div className={styles['section-block']}>
              <div className={styles['section-label']}>Customer Information</div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" required value={form.email} onChange={update('email')} placeholder="you@example.com" />
              </div>
              <div className={styles['form-two']}>
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" required value={form.firstName} onChange={update('firstName')} />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" required value={form.lastName} onChange={update('lastName')} />
                </div>
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" value={form.phone} onChange={update('phone')} placeholder="+1 (000) 000-0000" />
              </div>
            </div>

            <Reveal delay={1}>
              <div className={styles['section-block']}>
                <div className={styles['section-label']}>Shipping Address</div>
                <div className="form-group">
                  <label>Address</label>
                  <input type="text" required value={form.address} onChange={update('address')} placeholder="Street address, apartment, etc." />
                </div>
                <div className={styles['form-two']}>
                  <div className="form-group">
                    <label>City</label>
                    <input type="text" required value={form.city} onChange={update('city')} />
                  </div>
                  <div className="form-group">
                    <label>State / Region</label>
                    <input type="text" value={form.state} onChange={update('state')} />
                  </div>
                </div>
                <div className={styles['form-two']}>
                  <div className="form-group">
                    <label>Country</label>
                    <input type="text" required value={form.country} onChange={update('country')} />
                  </div>
                  <div className="form-group">
                    <label>Postcode</label>
                    <input type="text" required value={form.postcode} onChange={update('postcode')} />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className={styles['section-block']}>
                <div className={styles['section-label']}>Payment</div>
                <div className={styles['payment-block']}>
                  <label className={styles['payment-label']}>
                    <input type="radio" name="pay" defaultChecked className={styles['payment-radio']} />
                    Bank Transfer
                  </label>
                  <div className={styles['bank-info']}>
                    <div className={styles['bank-row']}>
                      <span className={styles['b-label']}>Bank Name</span>
                      <span className={styles['b-value']}>First Global Bank</span>
                    </div>
                    <div className={styles['bank-row']}>
                      <span className={styles['b-label']}>Account Name</span>
                      <span className={styles['b-value']}>NOIR / FORM Studio</span>
                    </div>
                    <div className={styles['bank-row']}>
                      <span className={styles['b-label']}>Account Number</span>
                      <span className={styles['b-value']}>000 1234 567890</span>
                    </div>
                  </div>
                  <div className={styles.instruction}>
                    Please transfer the total amount to the account above. After transferring, upload a screenshot of the payment and enter the payment reference code below.
                  </div>

                  <div style={{ marginBottom: 16 }}>
                    <label style={{ marginBottom: 10 }}>Upload Payment Screenshot</label>
                    {filePreview ? (
                      <div className={styles['file-preview']}>
                        <img src={filePreview} alt="preview" className={styles['file-preview-img']} />
                        <span className={styles['file-preview-name']}>{fileName}</span>
                        <button type="button" onClick={removeFile} className={styles['file-remove']}>Remove</button>
                      </div>
                    ) : (
                      <>
                        <input
                          type="file"
                          id="payment-file"
                          accept="image/*"
                          style={{ display: 'none' }}
                          onChange={handleFile}
                        />
                        <label htmlFor="payment-file" className={styles['file-label']}>
                          <div className={styles['file-label-text']}>Upload Payment Screenshot</div>
                          <div className={styles['file-label-sub']}>JPG, PNG or PDF (max 10MB)</div>
                        </label>
                      </>
                    )}
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label>Payment Code</label>
                    <input
                      type="text"
                      value={form.paymentCode}
                      onChange={update('paymentCode')}
                      placeholder="Enter reference / payment code"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </Reveal>

          <Reveal as="aside" delay={1}>
            <div className={styles.summary}>
              <div className={styles['summary-title']}>Order Summary</div>
              <div style={{ marginBottom: 12 }}>
                {items.map((item) => (
                  <div key={item.id} className={styles['summary-item']}>
                    <div className={styles['summary-img-wrap']}>
                      <img src={item.image} alt={item.name} className={styles['summary-img']} />
                      <span className={styles['summary-qty']}>{item.quantity}</span>
                    </div>
                    <div>
                      <div className={styles['summary-item-name']}>{item.name}</div>
                      <div className={styles['summary-item-meta']}>
                        {item.color} / {item.size}
                      </div>
                    </div>
                    <div className={styles['summary-item-price']}>
                      ${(item.price * item.quantity).toFixed(0)}
                    </div>
                  </div>
                ))}
              </div>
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
              <button type="submit" className="btn btn-primary btn-block">
                Place Order
              </button>
              <div style={{ marginTop: 16, textAlign: 'center' }}>
                <Link to="/cart" style={{ fontSize: 12, color: 'var(--color-dark-gray)', textDecoration: 'underline' }}>
                  Back to Cart
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </form>

      {confirm && (
        <div className={styles['modal-overlay']}>
          <Reveal as="div" className={styles.modal}>
            <div className={styles['modal-icon']}>
              <svg viewBox="0 0 24 24">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className={styles['modal-title']}>Order Confirmed</h2>
            <p className={styles['modal-desc']}>Thank you for your order.</p>
            <div className={styles['modal-order']}>ORDER #{confirm}</div>
            <div className={styles['modal-note']}>
              This is a frontend demonstration. No real order has been submitted.
              No payment has been processed.
            </div>
            <button
              onClick={continueShopping}
              className="btn btn-primary btn-block"
            >
              Continue Shopping
            </button>
          </Reveal>
        </div>
      )}
    </main>
  );
}
