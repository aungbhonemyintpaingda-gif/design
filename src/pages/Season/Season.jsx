import React, { useState } from 'react';
import Reveal from '../../components/Reveal/Reveal';
import sg1 from '../../assets/img/sg1.png';
import sg2 from '../../assets/img/sg2.png';
import sg3 from '../../assets/img/sg3.png';
import styles from './Season.module.css';

const pieces = [
  // Page 1
  { title: 'Structure Jacket 01', img: sg1 },
  { title: 'Tech Knit Layer', img: sg2 },
  { title: 'Form Trousers', img: sg3 },
  { title: 'Shadow Vest', img: sg1 },
  { title: 'Essential Coat', img: sg2 },
  { title: 'Utility Accessory', img: sg3 },
  { title: 'Luxe Shell', img: sg1 },
  { title: 'Minimal Knit', img: sg2 },
  { title: 'Urban Silhouette', img: sg3 },
  // Page 2
  { title: 'Structure Jacket 02', img: sg1 },
  { title: 'Tech Knit Layer 02', img: sg2 },
  { title: 'Form Trousers 02', img: sg3 },
  { title: 'Shadow Vest 02', img: sg1 },
  { title: 'Essential Coat 02', img: sg2 },
  { title: 'Utility Accessory 02', img: sg3 },
  { title: 'Luxe Shell 02', img: sg1 },
  { title: 'Minimal Knit 02', img: sg2 },
  { title: 'Urban Silhouette 02', img: sg3 },
  // Page 3
  { title: 'Structure Jacket 03', img: sg1 },
  { title: 'Tech Knit Layer 03', img: sg2 },
  { title: 'Form Trousers 03', img: sg3 },
  { title: 'Shadow Vest 03', img: sg1 },
  { title: 'Essential Coat 03', img: sg2 },
  { title: 'Utility Accessory 03', img: sg3 },
  { title: 'Luxe Shell 03', img: sg1 },
  { title: 'Minimal Knit 03', img: sg2 },
  { title: 'Urban Silhouette 03', img: sg3 },
];

function PlusIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export default function Season() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = pieces.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <main className={`${styles.page}`}>

      {/* ========== HERO: SPLIT CORAL/GREY BACKGROUND ========== */}
      <section className={styles.hero}>
        <div className={styles.wireframeOutline} aria-hidden="true" />
        <div className={styles.wireframeCorner} aria-hidden="true" />

        <div className={styles.heroInner}>
          <Reveal>
            {/* LEFT: Typography (7/12 cols) */}
            <div className={styles.heroLeft}>
              <span className={styles.heroKicker}>ONDECK GLOBAL</span>
              <h1 className={styles.heroTitle}>SEASON</h1>

              <div className={styles.heroCopyWrap}>
                <p className={styles.heroCopy}>
                  Our world is your canvas. Whether you move with purpose, break the rules, or find your own way — what you see here is yours to redefine.
                </p>
                <p className={styles.heroTagline}>
                  Tag <span className={styles.tagUser}>@OnDeck Global</span> on social to join the movement. We cannot wait to see how you move.
                </p>
                <a href="#collection" className={styles.ctaBtn}>
                  Explore Collection
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={2}>
            {/* RIGHT: Hero Image (5/12 cols) */}
            <div className={styles.heroRight}>
              <div className={styles.heroImgWrap}>
              <img
                  src="https://i.pinimg.com/1200x/68/20/24/6820246ce1dba98a537adca6b2d932e4.jpg"
                  alt="Season Feature Image"
                  className={styles.heroImg}
                />
              <div className={styles.accentBox} aria-hidden="true" />
              </div>
              <div className={styles.heroRef}>Ref: AT-2024 / Studio Shot 092</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ========== 9-PIECE SELECTED PIECES GRID ========== */}
      <section id="collection" className={styles.collection}>
        <div className={styles.collectionInner}>
          <div className={styles.collectionHeader}>
            <div>
              <h2 className={styles.collectionEyebrow}>The Archive</h2>
              <p className={styles.collectionHeading}>SELECT PIECES</p>
            </div>
            <div className={styles.pagination}>
              {[1, 2, 3].map((page) => (
                <React.Fragment key={page}>
                  <button
                    className={`${styles.pageNum} ${currentPage === page ? styles.active : ''}`}
                    onClick={() => setCurrentPage(page)}
                  >
                    {page}
                  </button>
                  {currentPage === page && <div className={styles.pageIndicator} />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className={styles.grid}>
            {currentItems.map((p, i) => (
              <Reveal key={`${currentPage}-${i}`} delay={(i % 3) + 1}>
                <article className={styles.pieceCard}>
                  <div className={styles.pieceImgWrap}>
                    <img src={p.img} alt={p.title} className={styles.pieceImg} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className={styles.sectionDivider}>
            <div 
              className={styles.dividerTrack} 
              onClick={() => setCurrentPage(prev => (prev % 3) + 1)}
              role="button"
              aria-label="Next Page"
            >
              <div 
                className={styles.dividerProgress} 
                style={{ 
                  width: '33.33%', 
                  left: `${(currentPage - 1) * 33.33}%` 
                }} 
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
