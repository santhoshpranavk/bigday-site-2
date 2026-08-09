import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star, ArrowRight } from 'lucide-react';
import BouquetSVG from './BouquetSVG';
import { formatINR } from '../utils/currency';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useCart();

  const formattedSpecimenNo = `No. ${String(index + 1).padStart(3, '0')}`;

  const isOutOfStock = !product.stock;
  const badgeText = isOutOfStock ? 'Sold Out' : product.badge;

  return (
    <div className="product-card deckled-card">
      {/* Header bar: Specimen tag left, Badge right */}
      <div className="card-top-bar">
        <span className="specimen-tag">{formattedSpecimenNo}</span>
        {badgeText && (
          <span
            className={`card-badge ${
              isOutOfStock ? 'badge-sold' : badgeText === 'Bestseller' ? 'badge-bestseller' : 'badge-new'
            }`}
          >
            {badgeText}
          </span>
        )}
      </div>

      {/* SVG Floral Illustration Frame */}
      <Link to={`/product/${product._id}`} className="card-art-frame">
        <BouquetSVG colors={product.colors} size={150} className="card-svg" />
      </Link>

      {/* Product Content */}
      <div className="card-body">
        <span className="eyebrow card-category">{product.category}</span>
        <Link to={`/product/${product._id}`} className="card-title-link">
          <h3 className="card-title">{product.name}</h3>
        </Link>
        <p className="card-desc">{product.description}</p>

        {/* Rating */}
        <div className="card-rating">
          <Star size={13} fill="#B08D57" color="#B08D57" />
          <span className="rating-value">{product.rating.toFixed(1)}</span>
        </div>

        {/* Price & Action */}
        <div className="card-footer">
          <div className="price-group">
            <span className="current-price">{formatINR(product.price)}</span>
            {product.mrp && <span className="mrp-price">{formatINR(product.mrp)}</span>}
          </div>

          <button
            className={`add-to-cart-btn ${isOutOfStock ? 'disabled' : ''}`}
            onClick={() => !isOutOfStock && addToCart(product)}
            disabled={isOutOfStock}
          >
            <ShoppingBag size={14} />
            <span>{isOutOfStock ? 'Sold Out' : 'Add to Bag'}</span>
          </button>
        </div>
      </div>

      <style>{`
        .product-card {
          display: flex;
          flex-direction: column;
          padding: 16px;
          height: 100%;
          background: var(--color-paper);
        }

        .card-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .card-badge {
          font-family: var(--font-sans);
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          padding: 3px 8px;
          border-radius: 2px;
        }

        .badge-bestseller {
          background-color: var(--color-gold);
          color: #FAF6ED;
        }

        .badge-new {
          background-color: var(--color-rose-deep);
          color: #FAF6ED;
        }

        .badge-sold {
          background-color: var(--color-ink-soft);
          color: #FAF6ED;
        }

        .card-art-frame {
          background: var(--color-paper-alt);
          border: 1px dashed rgba(36, 31, 26, 0.15);
          border-radius: 2px;
          padding: 24px 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: background-color 0.2s ease;
        }

        .card-art-frame:hover {
          background-color: #EADBCC;
        }

        .card-svg {
          transition: transform 0.3s ease;
        }

        .card-art-frame:hover .card-svg {
          transform: scale(1.05);
        }

        .card-body {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          margin-top: 14px;
        }

        .card-category {
          margin-bottom: 4px;
          color: var(--color-rose-deep);
        }

        .card-title-link {
          text-decoration: none;
        }

        .card-title {
          font-size: 18px;
          font-weight: 500;
          color: var(--color-ink);
          margin-bottom: 6px;
          line-height: 1.3;
          transition: color 0.2s ease;
        }

        .card-title-link:hover .card-title {
          color: var(--color-green);
        }

        .card-desc {
          font-size: 13px;
          color: var(--color-ink-soft);
          line-height: 1.45;
          margin-bottom: 12px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 16px;
        }

        .rating-value {
          font-size: 12px;
          font-weight: 600;
          color: var(--color-ink-soft);
        }

        .card-footer {
          margin-top: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          padding-top: 12px;
          border-top: 1px solid var(--border-hairline);
        }

        .price-group {
          display: flex;
          flex-direction: column;
        }

        .current-price {
          font-family: var(--font-serif);
          font-size: 19px;
          font-weight: 600;
          color: var(--color-green-deep);
        }

        .mrp-price {
          font-size: 12px;
          color: var(--color-ink-soft);
          text-decoration: line-through;
        }

        .add-to-cart-btn {
          background-color: var(--color-green);
          color: #FAF6ED;
          border: none;
          padding: 8px 14px;
          border-radius: 2px;
          font-family: var(--font-sans);
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
        }

        .add-to-cart-btn:hover:not(.disabled) {
          background-color: var(--color-green-deep);
          color: var(--color-gold);
        }

        .add-to-cart-btn.disabled {
          background-color: var(--color-paper-alt);
          color: var(--color-ink-soft);
          cursor: not-allowed;
          border: 1px solid var(--border-hairline);
        }
      `}</style>
    </div>
  );
};

export default ProductCard;
