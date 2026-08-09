import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Star, ArrowLeft, Check, Shield, Truck } from 'lucide-react';
import BouquetSVG from '../components/BouquetSVG';
import { formatINR } from '../utils/currency';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products/${id}`);
      if (!res.ok) {
        throw new Error('Product not found.');
      }
      const data = await res.json();
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container detail-loading">
        <BouquetSVG size={90} />
        <p>Loading wedding bouquet details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container detail-error">
        <h2>Product Not Found</h2>
        <p>{error || 'The requested arrangement could not be found.'}</p>
        <Link to="/" className="btn-primary" style={{ marginTop: '16px' }}>
          Back to Storefront
        </Link>
      </div>
    );
  }

  const isOutOfStock = !product.stock;

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Back Link */}
        <Link to="/" className="back-link">
          <ArrowLeft size={16} />
          <span>Back to All Collections</span>
        </Link>

        {/* Product Grid */}
        <div className="detail-layout">
          {/* Left Column: Large SVG Illustration Frame */}
          <div className="detail-art-card deckled-card">
            <span className="specimen-tag">SPECIMEN NO. #{product._id.slice(-6).toUpperCase()}</span>
            <div className="large-svg-wrapper">
              <BouquetSVG colors={product.colors} size={280} />
            </div>
            <div className="color-palette-bar">
              <span className="palette-label">Floral Hex Palette:</span>
              <div className="color-swatch-group">
                {product.colors.map((hex, i) => (
                  <div key={i} className="swatch-item">
                    <span className="swatch-circle" style={{ backgroundColor: hex }} />
                    <span className="swatch-hex">{hex}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Information & Actions */}
          <div className="detail-info">
            <div className="badge-category-row">
              <span className="eyebrow">{product.category}</span>
              {product.badge && <span className="detail-badge">{product.badge}</span>}
            </div>

            <h1 className="detail-title">{product.name}</h1>

            <div className="detail-rating-row">
              <div className="stars-flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.rating) ? '#B08D57' : 'none'}
                    color="#B08D57"
                  />
                ))}
              </div>
              <span className="rating-text">
                {product.rating.toFixed(1)} Rating • Fresh Wedding Bloom Guarantee
              </span>
            </div>

            <div className="detail-price-box">
              <span className="detail-price">{formatINR(product.price)}</span>
              {product.mrp && <span className="detail-mrp">{formatINR(product.mrp)}</span>}
              <span className="tax-inclusive">All taxes & handcrafting included</span>
            </div>

            <p className="detail-description">{product.description}</p>

            {/* Quantity & Add to Cart */}
            <div className="action-box">
              {!isOutOfStock && (
                <div className="qty-selector">
                  <label>Quantity:</label>
                  <select
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="qty-dropdown"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'bouquet' : 'bouquets'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <button
                className={`btn-primary detail-buy-btn ${isOutOfStock ? 'disabled' : ''}`}
                onClick={() => !isOutOfStock && addToCart(product, qty)}
                disabled={isOutOfStock}
              >
                <ShoppingBag size={18} />
                <span>{isOutOfStock ? 'Currently Out of Stock' : `Add ${qty} to Bag (${formatINR(product.price * qty)})`}</span>
              </button>
            </div>

            {/* Trust Callouts */}
            <div className="detail-guarantees">
              <div className="guarantee-item">
                <Truck size={18} color="#2E4034" />
                <div>
                  <strong>Morning Fresh Delivery</strong>
                  <p>Hand-delivered on your specified wedding date</p>
                </div>
              </div>
              <div className="guarantee-item">
                <Shield size={18} color="#2E4034" />
                <div>
                  <strong>Artisanal Hydration</strong>
                  <p>Packed with stem water reservoirs for maximum freshness</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .product-detail-page {
          padding: 40px 0 80px;
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--color-ink-soft);
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 30px;
          transition: color 0.2s ease;
        }

        .back-link:hover {
          color: var(--color-green);
        }

        .detail-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: start;
        }

        .detail-art-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: var(--color-paper);
        }

        .large-svg-wrapper {
          background: var(--color-paper-alt);
          border: 1px dashed var(--color-gold);
          border-radius: 2px;
          padding: 30px;
          margin: 20px 0;
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .color-palette-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 10px;
        }

        .palette-label {
          font-size: 12px;
          color: var(--color-ink-soft);
        }

        .color-swatch-group {
          display: flex;
          gap: 10px;
        }

        .swatch-item {
          display: flex;
          align-items: center;
          gap: 4px;
          font-family: monospace;
          font-size: 11px;
        }

        .swatch-circle {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid var(--border-hairline);
        }

        .badge-category-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 6px;
        }

        .detail-badge {
          background: var(--color-gold);
          color: #FAF6ED;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 2px 8px;
          border-radius: 2px;
        }

        .detail-title {
          font-size: 36px;
          color: var(--color-green-deep);
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .detail-rating-row {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
        }

        .stars-flex {
          display: flex;
          gap: 2px;
        }

        .rating-text {
          font-size: 13px;
          color: var(--color-ink-soft);
        }

        .detail-price-box {
          display: flex;
          align-items: baseline;
          gap: 12px;
          padding: 16px 0;
          border-top: 1px solid var(--border-hairline);
          border-bottom: 1px solid var(--border-hairline);
          margin-bottom: 20px;
        }

        .detail-price {
          font-family: var(--font-serif);
          font-size: 32px;
          font-weight: 600;
          color: var(--color-green-deep);
        }

        .detail-mrp {
          font-size: 16px;
          color: var(--color-ink-soft);
          text-decoration: line-through;
        }

        .tax-inclusive {
          font-size: 12px;
          color: var(--color-ink-soft);
          margin-left: auto;
        }

        .detail-description {
          font-size: 15px;
          line-height: 1.6;
          color: var(--color-ink-soft);
          margin-bottom: 28px;
        }

        .action-box {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 30px;
        }

        .qty-selector {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .qty-dropdown {
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          padding: 12px 14px;
          font-family: var(--font-sans);
          font-size: 14px;
          border-radius: 2px;
          outline: none;
        }

        .detail-buy-btn {
          flex-grow: 1;
          padding: 14px 24px;
          font-size: 13px;
        }

        .detail-guarantees {
          display: flex;
          flex-direction: column;
          gap: 12px;
          background: var(--color-paper-alt);
          padding: 20px;
          border: 1px solid var(--border-hairline);
        }

        .guarantee-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .guarantee-item strong {
          font-size: 13px;
          display: block;
        }

        .guarantee-item p {
          font-size: 12px;
          color: var(--color-ink-soft);
        }

        .detail-loading,
        .detail-error {
          text-align: center;
          padding: 80px 20px;
        }

        @media (max-width: 860px) {
          .detail-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductDetailPage;
