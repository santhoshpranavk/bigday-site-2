import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Filter, ChevronDown, CheckCircle } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import BouquetSVG from '../components/BouquetSVG';
import { productCategories } from '../../../server/models/Product'; // or defined local array

const CATEGORIES = [
  'All',
  'Bridal Bouquet',
  'Bridesmaid Posy',
  'Boutonniere',
  'Venue Centerpiece',
  'Flower Crown',
  'Toss Bouquet'
];

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOption, setSortOption] = useState('newest');

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, sortOption]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = '/api/products';
      const params = new URLSearchParams();

      if (selectedCategory !== 'All') {
        params.append('category', selectedCategory);
      }

      if (sortOption === 'low') {
        params.append('sort', 'low');
      } else if (sortOption === 'high') {
        params.append('sort', 'high');
      } else if (sortOption === 'rating') {
        params.append('sort', 'rating');
      }

      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-container">
          {/* Hero Left: Headline + CTA */}
          <div className="hero-left">
            <span className="eyebrow">
              <Sparkles size={13} style={{ marginRight: '6px' }} />
              ARTISANAL WEDDING FLORISTRY
            </span>
            <h1 className="hero-title">
              Bespoke Floral Art for Your <em>Big Day</em>
            </h1>
            <p className="hero-description">
              Handcrafted bridal bouquets, royal venue centerpieces, and delicate boutonnieres plucked fresh from sustainable farms on your wedding morning.
            </p>

            <div className="hero-cta-group">
              <a href="#shop" className="btn-primary">
                <span>Explore Collections</span>
                <ArrowRight size={16} />
              </a>
              <a href="#categories" className="btn-secondary">
                View Categories
              </a>
            </div>

            <div className="hero-trust-pills">
              <div className="trust-pill">
                <CheckCircle size={14} color="#2E4034" />
                <span>Same-day Morning Delivery</span>
              </div>
              <div className="trust-pill">
                <CheckCircle size={14} color="#2E4034" />
                <span>Zero Artificial Dyes</span>
              </div>
            </div>
          </div>

          {/* Hero Right: Floating Rotated Bouquet Card Stack */}
          <div className="hero-right">
            <div className="card-stack">
              {/* Back Card 1 */}
              <div className="stack-card card-back-1 deckled-card">
                <BouquetSVG colors={['#7B6B8D', '#EDE5F2']} size={120} />
                <span className="stack-card-title">Dusty Lavender Posy</span>
              </div>

              {/* Back Card 2 */}
              <div className="stack-card card-back-2 deckled-card">
                <BouquetSVG colors={['#B08D57', '#FAF6ED']} size={120} />
                <span className="stack-card-title">Rose Gold Boutonniere</span>
              </div>

              {/* Front Featured Hero Card */}
              <div className="stack-card card-front deckled-card">
                <span className="specimen-tag">No. 001 • HERO SPECIMEN</span>
                <div className="hero-svg-wrapper">
                  <BouquetSVG colors={['#9C5C68', '#E8C5C8']} size={180} />
                </div>
                <div className="hero-card-info">
                  <span className="eyebrow">Bridal Collection</span>
                  <h3>The Grand Royal Rose</h3>
                  <span className="hero-card-price">₹8,950</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES STRIP */}
      <section id="categories" className="categories-section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow">CURATED COLLECTIONS</span>
            <h2>Curated for Every Wedding Moment</h2>
            <p>From the bride's aisle walk to venue centerpieces, explore our tailored arrangements.</p>
          </div>

          <div className="category-grid">
            {CATEGORIES.filter((c) => c !== 'All').map((cat, idx) => {
              const catColors = [
                ['#9C5C68', '#E8C5C8'],
                ['#7B6B8D', '#EDE5F2'],
                ['#B08D57', '#FAF6ED'],
                ['#2E4034', '#E8C5C8'],
                ['#D64550', '#FDF5E6'],
                ['#E6A15C', '#F3E0BE']
              ][idx % 6];

              return (
                <button
                  key={cat}
                  className={`category-tile deckled-card ${
                    selectedCategory === cat ? 'active' : ''
                  }`}
                  onClick={() => {
                    setSelectedCategory(cat);
                    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <BouquetSVG colors={catColors} size={80} />
                  <h3>{cat}</h3>
                  <span className="tile-action">Explore Collection →</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SHOP SECTION */}
      <section id="shop" className="shop-section">
        <div className="container">
          <div className="shop-header">
            <div>
              <span className="eyebrow">OUR FLORAL CATALOG</span>
              <h2>Handcrafted Wedding Catalog</h2>
            </div>

            {/* Filter Chips & Sort Controls */}
            <div className="controls-wrapper">
              {/* Category Pills Filter */}
              <div className="category-pills">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort Dropdown */}
              <div className="sort-dropdown-box">
                <Filter size={14} color="#5B5449" />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="sort-select"
                >
                  <option value="newest">Featured & Newest</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown size={14} color="#5B5449" />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="loading-state">
              <BouquetSVG colors={['#9C5C68', '#B08D57']} size={80} />
              <p>Gathering fresh wedding blooms...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="no-products">
              <p>No products found in category "{selectedCategory}".</p>
              <button
                className="btn-secondary"
                onClick={() => {
                  setSelectedCategory('All');
                  setSortOption('newest');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product, idx) => (
                <ProductCard key={product._id} product={product} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* REASSURANCE BANNER */}
      <section id="delivery" className="reassurance-banner">
        <div className="container banner-flex">
          <div className="banner-text">
            <span className="eyebrow" style={{ color: '#B08D57' }}>FRESHNESS GUARANTEE</span>
            <h2>Hand-Delivered on Your Wedding Morning</h2>
            <p>
              We coordinate directly with your venue planner to ensure your floral arrangements arrive fresh, perfectly hydrated, and ready for your ceremony.
            </p>
          </div>
          <a href="#shop" className="btn-rose">
            Order Your Flowers
          </a>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-header center">
            <span className="eyebrow" style={{ color: '#B08D57' }}>REAL WEDDINGS</span>
            <h2 style={{ color: '#FAF6ED' }}>Loved by Couples Across India</h2>
            <p style={{ color: 'rgba(250, 246, 237, 0.7)' }}>
              See what couples say about BigDay's bespoke wedding florals.
            </p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="quote">
                "The Grand Royal Rose bouquet was the highlight of my wedding photos! The colors matched our royal theme perfectly and the fresh fragrance lasted all evening."
              </p>
              <div className="author-info">
                <strong>Ananya & Siddharth</strong>
                <span>Udaipur Palace Wedding</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="quote">
                "We ordered boutonnieres for 12 groomsmen and 8 bridesmaid posies. Delivered promptly at 7 AM on our big day in Mumbai. Exceptional craftsmanship!"
              </p>
              <div className="author-info">
                <strong>Pooja & Rohan</strong>
                <span>Mumbai Beachside Ceremony</span>
              </div>
            </div>

            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="quote">
                "The venue centerpieces transformed our reception tables completely. Everyone kept asking where we ordered these gorgeous bespoke flowers from."
              </p>
              <div className="author-info">
                <strong>Meera & Kabir</strong>
                <span>Delhi NCR Resort Wedding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        /* HERO SECTION */
        .hero-section {
          background: linear-gradient(180deg, var(--color-paper-alt) 0%, var(--color-paper) 100%);
          padding: 70px 0 80px;
          border-bottom: 1px solid var(--border-hairline);
          overflow: hidden;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 40px;
          align-items: center;
        }

        .hero-title {
          font-size: 52px;
          font-weight: 500;
          color: var(--color-green-deep);
          margin: 12px 0 18px;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }

        .hero-title em {
          font-style: italic;
          color: var(--color-rose-deep);
        }

        .hero-description {
          font-size: 16px;
          color: var(--color-ink-soft);
          max-width: 520px;
          margin-bottom: 28px;
          line-height: 1.6;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 32px;
        }

        .hero-trust-pills {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .trust-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 500;
          color: var(--color-ink-soft);
        }

        /* CARD STACK ANIMATED HERO */
        .hero-right {
          display: flex;
          justify-content: center;
          position: relative;
        }

        .card-stack {
          position: relative;
          width: 320px;
          height: 420px;
        }

        .stack-card {
          position: absolute;
          width: 280px;
          padding: 20px;
          background: var(--color-paper);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .card-back-1 {
          top: 0;
          left: -20px;
          transform: rotate(-8deg);
          background: var(--color-paper-alt);
          opacity: 0.85;
          z-index: 1;
        }

        .card-back-2 {
          top: 20px;
          right: -20px;
          transform: rotate(7deg);
          background: var(--color-paper-alt);
          opacity: 0.9;
          z-index: 2;
        }

        .card-front {
          top: 40px;
          left: 10px;
          transform: rotate(-1deg);
          z-index: 3;
          border-color: var(--color-gold);
          box-shadow: 0 16px 36px rgba(36, 31, 26, 0.12);
        }

        .stack-card-title {
          font-family: var(--font-serif);
          font-size: 14px;
          margin-top: 10px;
          color: var(--color-ink-soft);
        }

        .hero-svg-wrapper {
          background: var(--color-paper-alt);
          padding: 16px;
          margin: 10px 0;
          border: 1px dashed var(--color-gold);
          border-radius: 2px;
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .hero-card-info {
          text-align: center;
        }

        .hero-card-info h3 {
          font-size: 20px;
          margin: 2px 0 4px;
        }

        .hero-card-price {
          font-family: var(--font-serif);
          font-size: 18px;
          font-weight: 600;
          color: var(--color-green);
        }

        /* CATEGORIES STRIP */
        .categories-section {
          padding: 80px 0;
          background-color: var(--color-paper);
        }

        .section-header {
          margin-bottom: 40px;
        }

        .section-header.center {
          text-align: center;
        }

        .section-header h2 {
          font-size: 34px;
          margin: 6px 0 8px;
        }

        .section-header p {
          font-size: 15px;
          color: var(--color-ink-soft);
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .category-tile {
          padding: 24px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          cursor: pointer;
          border: 1px solid var(--border-hairline);
        }

        .category-tile h3 {
          font-size: 18px;
          margin: 14px 0 6px;
        }

        .tile-action {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--color-rose-deep);
          text-transform: uppercase;
        }

        .category-tile.active {
          border-color: var(--color-gold);
          background-color: var(--color-paper-alt);
        }

        /* SHOP SECTION */
        .shop-section {
          padding: 60px 0 90px;
          background-color: var(--color-paper);
          border-top: 1px solid var(--border-hairline);
        }

        .shop-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .shop-header h2 {
          font-size: 32px;
          margin-top: 4px;
        }

        .controls-wrapper {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .category-pills {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .pill-btn {
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          color: var(--color-ink);
          padding: 7px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .pill-btn:hover {
          border-color: var(--color-gold);
        }

        .pill-btn.active {
          background: var(--color-green);
          color: #FAF6ED;
          border-color: var(--color-green);
        }

        .sort-dropdown-box {
          position: relative;
          display: flex;
          align-items: center;
          gap: 6px;
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          padding: 6px 12px;
          border-radius: 4px;
        }

        .sort-select {
          appearance: none;
          background: none;
          border: none;
          font-family: var(--font-sans);
          font-size: 12px;
          font-weight: 500;
          color: var(--color-ink);
          cursor: pointer;
          outline: none;
          padding-right: 14px;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .loading-state,
        .no-products {
          text-align: center;
          padding: 60px 20px;
          color: var(--color-ink-soft);
        }

        /* REASSURANCE BANNER */
        .reassurance-banner {
          background-color: var(--color-paper-alt);
          border-top: 1px solid var(--border-hairline);
          border-bottom: 1px solid var(--border-hairline);
          padding: 50px 0;
        }

        .banner-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .banner-text h2 {
          font-size: 28px;
          color: var(--color-green-deep);
          margin: 4px 0 8px;
        }

        .banner-text p {
          font-size: 15px;
          color: var(--color-ink-soft);
          max-width: 600px;
        }

        /* TESTIMONIALS SECTION */
        .testimonials-section {
          background-color: var(--color-green-deep);
          padding: 80px 0;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .testimonial-card {
          background: rgba(250, 246, 237, 0.05);
          border: 1px solid rgba(176, 141, 87, 0.3);
          padding: 28px 24px;
          border-radius: 2px;
          display: flex;
          flex-direction: column;
        }

        .stars {
          color: var(--color-gold);
          letter-spacing: 3px;
          margin-bottom: 12px;
          font-size: 16px;
        }

        .quote {
          font-family: var(--font-serif);
          font-style: italic;
          font-size: 15px;
          line-height: 1.6;
          color: #FAF6ED;
          margin-bottom: 20px;
          flex-grow: 1;
        }

        .author-info {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(250, 246, 237, 0.15);
          padding-top: 12px;
        }

        .author-info strong {
          font-size: 14px;
          color: #FAF6ED;
        }

        .author-info span {
          font-size: 12px;
          color: var(--color-gold);
        }

        /* RESPONSIVE MEDIA QUERIES */
        @media (max-width: 1024px) {
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 980px) {
          .hero-container {
            grid-template-columns: 1fr;
          }
          .hero-right {
            margin-top: 30px;
          }
          .category-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .banner-flex {
            flex-direction: column;
            text-align: center;
          }
          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .hero-title {
            font-size: 38px;
          }
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch;
          }
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default HomePage;
