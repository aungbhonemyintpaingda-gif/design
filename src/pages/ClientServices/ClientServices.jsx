import { useState } from 'react';
import Accordion from '../../components/Accordion/Accordion';
import Reveal from '../../components/Reveal/Reveal';
import styles from './ClientServices.module.css';

const faqs = [
  {
    id: 'shipping',
    title: 'Shipping',
    items: [
      {
        q: 'How long does shipping take?',
        a: 'Standard shipping typically takes 3–7 business days within domestic markets and 7–14 business days internationally. Express shipping is available at checkout for 1–3 business day delivery. All orders are processed within 1–2 business days of receipt.',
      },
      {
        q: 'Do you offer free shipping?',
        a: 'Yes, we offer complimentary standard shipping on all orders over $150. This applies to both domestic and select international destinations.',
      },
      {
        q: 'How do I track my order?',
        a: 'Once your order ships, you will receive a shipping confirmation email with a tracking number. Use this number on our order information page or the carrier website to monitor delivery progress.',
      },
    ],
  },
  {
    id: 'returns',
    title: 'Returns',
    items: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns within 30 days of delivery. Items must be unworn, unwashed, and in original condition with all tags attached. Returns are free for domestic orders. International return shipping is the responsibility of the customer unless the item is defective.',
      },
      {
        q: 'How do I initiate a return?',
        a: 'Visit our order information page, enter your order number and email, and select "Request Return" on eligible items. We will email you a prepaid return label and instructions.',
      },
      {
        q: 'When will I receive my refund?',
        a: 'Once we receive and process your returned item (typically 3–5 business days after arrival at our warehouse), your refund will be issued to the original payment method. Please allow up to 10 business days for the refund to appear in your account.',
      },
    ],
  },
  {
    id: 'payment',
    title: 'Payment',
    items: [
      {
        q: 'What payment methods are available?',
        a: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover), as well as PayPal. We also offer bank transfer at checkout for those who prefer direct deposit. All transactions are secured with industry-standard SSL encryption.',
      },
      {
        q: 'When will I be charged?',
        a: 'For card and PayPal orders, your payment method is authorized at checkout and charged once your order ships. For bank transfers, payment is collected at the time of order and we begin processing once confirmation is received.',
      },
      {
        q: 'Is my payment information secure?',
        a: 'Yes. We never store full card details on our servers. All payments are processed through industry-leading, PCI DSS-compliant payment processors. Your information is protected by 256-bit SSL encryption.',
      },
    ],
  },
  {
    id: 'size-guide',
    title: 'Size Guide',
    items: [
      {
        q: 'How do I choose my size?',
        a: 'We recommend reviewing the size chart listed on each product page. Our items are listed in true-to-size measurements (chest, waist, inseam, etc.) in both centimeters and inches. If you are between sizes, use the fit description on each product to decide—items marked "oversized" or "relaxed" can be sized down for a closer fit.',
      },
      {
        q: 'What if the item does not fit?',
        a: 'We offer free size exchanges for domestic orders within 30 days of delivery. Simply request a return from the order page and note that you would prefer an exchange. We will send the new size as soon as the return is received.',
      },
      {
        q: 'Do your sizes run true to standard sizing?',
        a: 'In most cases, yes. Each product page includes specific measurements taken from the actual garment. For the most accurate fit, compare these measurements to a similar item you own and fits well. Our customer service team is also happy to advise—contact us with the product and your measurements.',
      },
    ],
  },
  {
    id: 'order-information',
    title: 'Order Information',
    items: [
      {
        q: 'How do I check my order?',
        a: 'Use the order number included in your confirmation email along with your email address to access your order information. You can view status, tracking details, item details, and initiate returns or exchanges there.',
      },
      {
        q: 'Can I modify or cancel my order?',
        a: 'Orders can be modified or cancelled within 60 minutes of placement, as long as they have not yet entered fulfillment. After that window, please contact customer support and we will do our best to accommodate changes.',
      },
      {
        q: 'I received the wrong / a defective item. What now?',
        a: 'Please contact us immediately with your order number and photos of the issue. We will send a replacement or arrange a full return, and cover all associated shipping costs. Customer satisfaction is our priority.',
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    items: [
      {
        q: 'How do I contact customer support?',
        a: 'You can reach our customer service team via the contact form below, or by email at support@noirform.example. Our team responds within 1 business day, Monday through Friday. Response times may be slightly longer during sale periods.',
      },
      {
        q: 'What are your customer service hours?',
        a: 'Our support team is available Monday to Friday, 9:00 AM to 6:00 PM (GMT +8). We are closed on weekends and public holidays, but respond to all messages in the order they are received when we reopen.',
      },
    ],
  },
];

const navTiles = [
  { id: 'shipping', label: 'Shipping' },
  { id: 'returns', label: 'Returns' },
  { id: 'payment', label: 'Payment' },
  { id: 'size-guide', label: 'Size Guide' },
  { id: 'order-information', label: 'Order Information' },
  { id: 'contact', label: 'Contact' },
];

export default function ClientServices() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const scrollTo = (id) => {
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      alert('Please fill in Name, Email and Message.');
      return;
    }
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <main className={`${styles.page} container`}>
      <Reveal>
        <h1 className={styles['page-title']}>Client Services</h1>
        <p className={styles['page-subtitle']}>Your questions, answered.</p>
      </Reveal>

      <Reveal delay={1}>
        <div className={styles['nav-tiles']}>
          {navTiles.map((t) => (
            <button key={t.id} className={styles['nav-tile']} onClick={() => scrollTo(t.id)}>
              {t.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className={styles['accordion-wrap']}>
        {faqs.map((section, si) => (
          <Reveal key={section.id} as="div" id={`section-${section.id}`} delay={Math.min(si + 1, 4)}>
            <h2 className={styles['section-heading']}>{section.title}</h2>
            <div>
              {section.items.map((item, i) => (
                <Accordion key={i} title={item.q}>
                  <p>{item.a}</p>
                </Accordion>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal as="div" className={styles['contact-wrap']} id="section-form" delay={1}>
        <h2 className={styles['contact-title']}>Contact Us</h2>
        <p className={styles['contact-sub']}>
          Our team responds within 1 business day, Monday to Friday.
        </p>
        {sent && <div className={styles['success-msg']}>Thank you. Your message has been received.</div>}
        <form onSubmit={submit}>
          <div className={styles['form-two']}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" value={form.name} onChange={update('name')} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" value={form.email} onChange={update('email')} required />
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input type="text" value={form.subject} onChange={update('subject')} />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea value={form.message} onChange={update('message')} required />
          </div>
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </Reveal>
    </main>
  );
}
