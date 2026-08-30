import React from 'react';
import Reveal from '../../components/Reveal/Reveal';
import styles from './DesignConcept.module.css';

function HeartIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function ProductCardV1() {
  return (
    <div className={`${styles.cardV1} ${styles.cardShadow} group`}>
      <div className={styles.cardImageWrap}>
        <img
          src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800"
          alt="Modern Jacket"
          className={`${styles.cardImageZoom} ${styles.imageZoom}`}
        />
        <div className={styles.topBadges}>
          <span className={styles.limitedBadge}>Limited Edition</span>
          <div className={styles.orangeDot} />
        </div>
        <button className={`${styles.wishlistV1} ${styles.blurBg}`} aria-label="Add to wishlist">
          <HeartIcon className={styles.heartIconV1} />
        </button>
        <div className={`${styles.priceTagV1} ${styles.headingBold}`}>$240</div>
      </div>
      <div className={styles.cardBodyV1}>
        <div className={styles.cardHeaderV1}>
          <h3 className={`${styles.cardTitleV1} ${styles.headingBold}`}>URBAN SHELL V1</h3>
          <span className={styles.cardCategoryV1}>//TECHWEAR</span>
        </div>
        <button className={`${styles.addToCartV1} ${styles.btnOrange} ${styles.headingBold}`}>Add to Cart</button>
      </div>
    </div>
  );
}

function ProductCardV2() {
  return (
    <div className={`${styles.cardV2} ${styles.cardShadow} group`}>
      <div className={styles.cardImageWrapV2}>
        <img
          src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=800"
          alt="Modern Shirt"
          className={`${styles.cardImageZoom} ${styles.imageGrayscale}`}
        />
      </div>
      <div className={styles.cardOverlayV2}>
        <div className={styles.overlayContentV2}>
          <div className={styles.collectionRowV2}>
            <div className={styles.orangeLineV2} />
            <span className={styles.collectionLabelV2}>Collection 2024</span>
          </div>
          <h3 className={`${styles.cardTitleV2} ${styles.headingBold}`}>GRAPHITE POPLIN</h3>
          <div className={styles.quickAddRowV2}>
            <span className={styles.priceV2}>$185.00</span>
            <button className={styles.quickAddLinkV2}>Quick Add +</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCardV3() {
  return (
    <div className={`${styles.cardV3} ${styles.cardShadow} group`}>
      <div className={styles.cardImageWrapV3}>
        <img
          src="https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&q=80&w=800"
          alt="Modern Pants"
          className={`${styles.cardImageZoom} ${styles.imageZoom}`}
        />
        <div className={styles.hoverWhiteOverlayV3} />
      </div>
      <div className={styles.cardBodyV3}>
        <div>
          <div className={styles.skuRowV3}>
            <span className={styles.skuLabelV3}>SKU: 882-01</span>
            <div className={styles.orangeDot} style={{ transform: 'scale(0.75)' }} />
          </div>
          <h3 className={`${styles.cardTitleV3} ${styles.headingBold}`}>LINEAR TROUSER</h3>
          <p className={styles.cardDescV3}>Sandstone Grey / Regular Fit</p>
        </div>
        <div className={styles.cardInfoRightV3}>
          <div className={`${styles.priceV3} ${styles.headingBold}`}>$320</div>
          <div className={styles.swatchesV3}>
            <span className={styles.swatchV3} style={{ backgroundColor: '#262626' }} />
            <span className={styles.swatchV3} style={{ backgroundColor: '#d4d4d4' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductCardV4() {
  return (
    <div className={`${styles.cardV4} ${styles.cardShadow} group`}>
      <div className={styles.cardImageWrap}>
        <img
          src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&q=80&w=800"
          alt="Modern Jacket"
          className={`${styles.cardImageZoom} ${styles.imageZoom}`}
        />
        <div className={styles.cardOverlayV4}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div className={`${styles.brandTagV4} ${styles.headingBold}`}>VELOUR&reg;</div>
            <button className={styles.wishlistV4} aria-label="Add to wishlist">
              <HeartIcon className={styles.heartIconV4} />
            </button>
          </div>
          <div className={styles.bottomContentV4}>
            <div className={styles.titleRowV4}>
              <h3 className={`${styles.cardTitleV4} ${styles.headingBold}`}>NEO-LEATHER MK.II</h3>
              <div className={styles.orangeDot} />
            </div>
            <div className={styles.priceRowV4}>
              <span className={styles.priceV4}>$1,200</span>
              <span className={styles.dividerV4} />
              <span className={styles.soldOutV4}>SOLD OUT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArrowRightIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}

function ProductCardModern1() {
  return (
    <div className={styles.modernCard1}>
      <div className={styles.systemBadge}>SYSTEM_01</div>
      <button className={styles.wishlistIconTop} aria-label="Add to wishlist">
        <HeartIcon className={styles.wishlistIcon} />
      </button>
      
      <div className={styles.imageWrap1}>
        <img 
          src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=600&h=900&auto=format&fit=crop" 
          alt="Urban Jacket" 
          className={styles.productImg1} 
        />
        <div className={styles.gradientOverlay1}></div>
      </div>

      <div className={styles.cardInfo1}>
        <h2 className={styles.displayTitle1}>Urban Archive<br/>Shell</h2>
        <div className={styles.metaInfo1}>
          <div className={styles.defLabel1}>
            DEF: FR-9000 // WATERPROOF
          </div>
          <div className={styles.priceDisplay1}>$480</div>
        </div>
        
        <div className={styles.footerRow1}>
          <div className={styles.swatches1}>
            <div className={styles.swatch1} style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}></div>
            <div className={styles.swatch1} style={{ backgroundColor: '#374151' }}></div>
            <div className={styles.swatch1} style={{ backgroundColor: '#312e81' }}></div>
          </div>
          <button className={styles.cta1}>New Arrival</button>
        </div>
      </div>
    </div>
  );
}

function ProductCardModern2() {
  return (
    <div className={styles.modernCard2}>
      <div className={styles.imageWrap2}>
        <img 
          src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&h=600&auto=format&fit=crop" 
          alt="Blazer" 
          className={styles.productImg1} 
        />
        <div className={styles.revBadge2}>REV-02</div>
      </div>
      <div className={styles.cardBody2}>
        <div>
          <div className={styles.layerLabel2}>
            <div className={styles.line2}></div>
            <span className={styles.layerText2}>Outerwear Layer</span>
          </div>
          <h3 className={styles.displayTitle2}>TECH<br/>STRUCTURE</h3>
          <p className={styles.desc2}>Engineered with high-tensile nylon weave for structural integrity and mobility.</p>
        </div>
        
        <div className={styles.footer2}>
          <div className={styles.priceRow2}>
            <span className={styles.priceLabel2}>PRICE</span>
            <span className={styles.priceVal2}>$540</span>
          </div>
          <button className={styles.cta2}>Sold Out</button>
        </div>
      </div>
    </div>
  );
}

function ProductCardModern3() {
  return (
    <div className={styles.modernCard3}>
      <img 
        src="https://images.unsplash.com/photo-1516762689617-e1cffcef479d?q=80&w=600&h=900&auto=format&fit=crop" 
        alt="Shirt" 
        className={styles.bgImg3} 
      />
      <div className={styles.topOverlay3}></div>
      
      <div className={styles.content3}>
        <div className={styles.exclusiveBadge3}>EXCLUSIVE CONTENT</div>
        <h3 className={styles.displayTitle3}>MODULAR<br/>CANVAS</h3>
        <p className={styles.subtitle3}>Organic Cotton Blend / Internal Strapping</p>
        
        <div className={styles.priceRow3}>
          <div className={styles.price3}>$185</div>
          <button className={styles.discoverBtn3}>
            <span className={styles.discoverText3}>Discover</span>
            <div className={styles.arrowCircle3}>
              <ArrowRightIcon className={styles.wishlistIcon} style={{ width: 14, height: 14 }} />
            </div>
          </button>
        </div>
      </div>
      
      <div className={styles.sideText3}>
        REF# 99-CANVAS-MOD
      </div>
    </div>
  );
}

function ProductCardModern4() {
  return (
    <div className={styles.modernCard4}>
      <div className={styles.innerCard4}>
        <div className={styles.topRow4}>
          <span className={styles.typeLabel4}>TYPE: C-2</span>
          <div className={styles.dotsRow4}>
            <div className={`${styles.dot4} ${styles.dotOrange4}`}></div>
            <div className={styles.dot4}></div>
            <div className={styles.dot4}></div>
          </div>
        </div>
        
        <div className={styles.imgWrap4}>
          <img 
            src="https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=600&h=600&auto=format&fit=crop" 
            alt="Accessory" 
            className={styles.productImg4} 
          />
        </div>

        <div className={styles.textCenter4}>
          <h4 className={styles.category4}>Advanced Accessories</h4>
          <h3 className={styles.displayTitle4}>Orbital Utility Pack</h3>
          
          <div className={styles.priceRow4}>
            <span className={styles.priceLine4}></span>
            <span className={styles.priceVal4}>$120.00</span>
            <span className={styles.priceLine4}></span>
          </div>

          <button className={styles.cta4}>
            <span className={styles.ctaText4}>View Details</span>
            <div className={styles.ctaBg4}></div>
          </button>
        </div>
      </div>
      <div className={styles.footer4}>
        <span>Unit: 004</span>
        <span>Mass: 2.4kg</span>
      </div>
    </div>
  );
}

function PlusIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

function ProductCardMini1() {
  return (
    <div className={styles.miniCard1}>
      <div className={styles.aspectProduct}>
        <img 
          src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop" 
          alt="Product 1" 
          className={styles.imgScale} 
        />
        <div className={styles.gradientOverlayMini1}></div>
      </div>
      <div className={styles.infoMini1}>
        <div>
          <h3 className={styles.titleMini1}>Classic Blazer</h3>
          <p className={styles.priceMini1}>$189</p>
          <p className={styles.variantsMini1}>BLACK / NAVY / GREY</p>
        </div>
        <button className={styles.btnMini1} aria-label="Add to cart">
          <PlusIcon style={{ width: 18, height: 18 }} />
        </button>
      </div>
    </div>
  );
}

function ProductCardMini2() {
  return (
    <div className={styles.miniCard2}>
      <div className={`${styles.aspectProduct} ${styles.imgWrapMini2}`}>
        <img 
          src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop" 
          alt="Product 2" 
          className={styles.imgScale} 
        />
      </div>
      <div>
        <div className={styles.dividerMini2}></div>
        <div>
          <h3 className={styles.titleMini2}>Minimal Tee</h3>
          <span className={styles.priceMini2}>$89</span>
          <span className={styles.sizesMini2}>S M L XL</span>
        </div>
        <button className={styles.ctaMini2}>Shop Now</button>
      </div>
    </div>
  );
}

function ProductCardMini3() {
  return (
    <div className={styles.miniCard3}>
      <div className={styles.imgWrapMini3}>
        <div className={styles.aspectProduct}>
          <img 
            src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop" 
            alt="Product 3" 
            className={styles.imgScale} 
          />
        </div>
      </div>
      <div className={styles.textCenterMini3}>
        <h3 className={styles.titleMini3}>Tailored Trousers</h3>
        <p className={styles.priceMini3}>$129</p>
        <p className={styles.collectionMini3}>ESSENTIAL COLLECTION</p>
        <div className={styles.dotMini3}></div>
      </div>
    </div>
  );
}

function ProductCardMini4() {
  return (
    <div className={styles.miniCard4}>
      <div className={styles.aspectProduct}>
        <img 
          src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop" 
          alt="Product 4" 
          className={styles.imgScale} 
        />
        <div className={styles.eliteBadge4}>Elite</div>
      </div>
      <div className={styles.infoMini4}>
        <h3 className={styles.titleMini4}>Premium Sneakers</h3>
        <p className={styles.priceMini4}>USD 149.00</p>
        <button className={styles.ctaMini4}>Quick Add</button>
      </div>
    </div>
  );
}

function ProductCardApple1() {
  return (
    <div className={`${styles.appleCard} group cursor-pointer`}>
      <div className={styles.appleImageContainer}>
        <img 
          src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" 
          alt="Luxury Hoodie" 
          className={styles.appleImgZoom}
          style={{ objectFit: 'contain', padding: '32px' }}
        />
      </div>
      <div className={styles.appleInfo1}>
        <h3 className={styles.appleTitle1}>Archive Box Hoodie</h3>
        <p className={styles.applePrice1}>$340.00</p>
      </div>
    </div>
  );
}

function ProductCardApple2() {
  return (
    <div className={`${styles.appleCard} ${styles.appleCard2} group cursor-pointer`}>
      <div className={styles.appleImageContainer}>
        <img 
          src="https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=800&auto=format&fit=crop" 
          alt="Premium Jacket" 
          className={styles.appleImgZoom}
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.appleArrowTop}>
          <ArrowRightIcon style={{ width: 24, height: 24 }} />
        </div>
      </div>
      <div className={styles.appleInfo2}>
        <div className={styles.appleLine2}></div>
        <div>
          <h3 className={styles.appleTitle2}>System<br/>Technical Bomber</h3>
          <p className={styles.applePrice2}>$585</p>
        </div>
      </div>
    </div>
  );
}

function ProductCardApple3() {
  return (
    <div className={`${styles.appleCard} group cursor-pointer`}>
      <div className={styles.appleImageContainer}>
        <img 
          src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop" 
          alt="Minimal Knitwear" 
          className={styles.appleImgZoom}
          style={{ objectFit: 'cover' }}
        />
        <div className={styles.appleBadge3}>Collection 01</div>
        <div className={styles.applePriceOverlay3}>
          <p className={styles.applePrice3}>$220.00</p>
        </div>
      </div>
      <div className={styles.appleInfo3}>
        <h3 className={styles.appleTitle3}>Nova Knit Base Layer</h3>
        <div className={styles.appleSwatches3}>
          <div className={styles.appleSwatch3} style={{ backgroundColor: '#000' }}></div>
          <div className={styles.appleSwatch3} style={{ backgroundColor: '#e5e7eb' }}></div>
        </div>
      </div>
    </div>
  );
}

function ProductCardApple4() {
  return (
    <div className={`${styles.appleCard4} group cursor-pointer`}>
      <div className={styles.appleInnerImg4}>
        <div className={styles.appleImageContainer} style={{ background: '#fff' }}>
          <img 
            src="https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop" 
            alt="Tailored Outerwear" 
            className={styles.appleImgZoom}
            style={{ objectFit: 'contain', mixBlendMode: 'multiply' }}
          />
          <div className={styles.appleGrade4}>Premium Grade</div>
        </div>
      </div>
      <div className={styles.appleInfo4}>
        <div className={styles.appleRow4}>
          <h3 className={styles.appleTitle4}>Urban Utility Overcoat</h3>
          <p className={styles.applePrice4}>$890</p>
        </div>
        <div className={styles.appleSelectSize4}>Select Size</div>
      </div>
    </div>
  );
}

export default function DesignConcept() {
  return (
    <main className={`${styles.page} section-padding container`}>
      <Reveal>
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>
            Product Card <span className={styles.orangeText}>Concepts</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Explore our premium modern streetwear card layouts designed for high-impact visual storytelling.
          </p>
        </div>
      </Reveal>

      <div className={styles.grid}>
        <Reveal delay={1}>
          <ProductCardV1 />
        </Reveal>
        <Reveal delay={2}>
          <ProductCardV2 />
        </Reveal>
        <Reveal delay={3}>
          <ProductCardV3 />
        </Reveal>
        <Reveal delay={4}>
          <ProductCardV4 />
        </Reveal>
      </div>

      <div className={styles.modernSection}>
        <Reveal>
          <h2 className={styles.modernTitle}>Modern Industrial <span className={styles.orangeText}>Collection</span></h2>
        </Reveal>
        
        <div className={styles.modernGrid}>
          <Reveal delay={1}>
            <ProductCardModern1 />
          </Reveal>
          <Reveal delay={2}>
            <ProductCardModern2 />
          </Reveal>
          <Reveal delay={3}>
            <ProductCardModern3 />
          </Reveal>
          <Reveal delay={4}>
            <ProductCardModern4 />
          </Reveal>
        </div>
      </div>

      <div className={styles.minimalistSection}>
        <Reveal>
          <h2 className={styles.minimalistTitle}>Minimalist Fashion <span className={styles.orangeText}>Clothing</span></h2>
        </Reveal>
        
        <div className={styles.minimalistGrid}>
          <Reveal delay={1}>
            <ProductCardMini1 />
          </Reveal>
          <Reveal delay={2}>
            <ProductCardMini2 />
          </Reveal>
          <Reveal delay={3}>
            <ProductCardMini3 />
          </Reveal>
          <Reveal delay={4}>
            <ProductCardMini4 />
          </Reveal>
        </div>
      </div>

      <div className={styles.contemporarySection}>
        <Reveal>
          <h2 className={styles.contemporaryTitle}>Contemporary <span className={styles.orangeText}>Fashion</span></h2>
        </Reveal>
        
        <div className={styles.contemporaryGrid}>
          <Reveal delay={1}>
            <ProductCardApple1 />
          </Reveal>
          <Reveal delay={2}>
            <ProductCardApple2 />
          </Reveal>
          <Reveal delay={3}>
            <ProductCardApple3 />
          </Reveal>
          <Reveal delay={4}>
            <ProductCardApple4 />
          </Reveal>
        </div>
      </div>
    </main>
  );
}
