import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import BouquetSVG from './BouquetSVG';
import { formatINR } from '../utils/currency';

const CartDrawer = ({ onProceedCheckout }) => {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQty, totalPrice, totalCount } =
    useCart();

  if (!isCartOpen) return null;

  return (
    <div className="cart-drawer-overlay">
      <div className="cart-backdrop" onClick={() => setIsCartOpen(false)} />

      <div className="cart-drawer">
        {/* Drawer Header */}
        <div className="drawer-header">
          <div className="drawer-title-group">
            <ShoppingBag size={20} color="#2E4034" />
            <h2>Your Wedding Bag</h2>
            <span className="count-pill">{totalCount} items</span>
          </div>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {/* Drawer Body / Cart Items */}
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <BouquetSVG colors={['#9C5C68', '#B08D57']} size={100} />
              <h3>Your bag is currently empty</h3>
              <p>Explore our bespoke floral arrangements and add items for your big day.</p>
              <button
                className="btn-primary"
                onClick={() => setIsCartOpen(false)}
                style={{ marginTop: '16px' }}
              >
                Browse Collections
              </button>
            </div>
          ) : (
            <div className="cart-items-list">
              {cart.map((item) => (
                <div key={item.productId} className="cart-item-row">
                  {/* SVG Thumbnail */}
                  <div className="item-thumb">
                    <BouquetSVG colors={item.colors} size={54} />
                  </div>

                  {/* Details */}
                  <div className="item-info">
                    <span className="eyebrow item-cat">{item.category}</span>
                    <h4 className="item-title">{item.name}</h4>
                    <span className="item-unit-price">{formatINR(item.price)} each</span>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="stepper-box">
                    <button
                      className="step-btn"
                      onClick={() => updateQty(item.productId, -1)}
                      title="Decrease quantity"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="step-qty">{item.qty}</span>
                    <button
                      className="step-btn"
                      onClick={() => updateQty(item.productId, 1)}
                      title="Increase quantity"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  {/* Subtotal & Delete */}
                  <div className="item-right">
                    <span className="item-subtotal">{formatINR(item.price * item.qty)}</span>
                    <button
                      className="delete-item-btn"
                      onClick={() => removeFromCart(item.productId)}
                      title="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="footer-summary-row">
              <span>Subtotal</span>
              <span className="summary-total">{formatINR(totalPrice)}</span>
            </div>
            <p className="delivery-note">Fresh delivery fee & tax calculated at checkout.</p>

            <button
              className="btn-primary checkout-action-btn"
              onClick={() => {
                setIsCartOpen(false);
                onProceedCheckout();
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      <style>{`
        .cart-drawer-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 200;
          display: flex;
          justify-content: flex-end;
        }

        .cart-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(36, 31, 26, 0.5);
          backdrop-filter: blur(2px);
          animation: fadeIn 0.2s ease;
        }

        .cart-drawer {
          position: relative;
          z-index: 201;
          width: 440px;
          max-width: 100%;
          height: 100%;
          background: var(--color-paper);
          display: flex;
          flex-direction: column;
          box-shadow: -10px 0 30px rgba(0, 0, 0, 0.15);
          animation: slideLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .drawer-header {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border-hairline);
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: var(--color-paper-alt);
        }

        .drawer-title-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .drawer-title-group h2 {
          font-size: 20px;
          color: var(--color-ink);
        }

        .count-pill {
          background: var(--color-gold);
          color: #FAF6ED;
          font-size: 11px;
          font-weight: 600;
          padding: 2px 8px;
          border-radius: 10px;
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--color-ink);
          cursor: pointer;
          padding: 4px;
          border-radius: 4px;
          transition: background-color 0.2s ease;
        }

        .close-btn:hover {
          background: var(--border-hairline);
        }

        .drawer-body {
          flex-grow: 1;
          overflow-y: auto;
          padding: 20px;
        }

        .empty-cart-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 60px 20px;
        }

        .empty-cart-state h3 {
          font-size: 20px;
          margin: 16px 0 6px;
        }

        .empty-cart-state p {
          font-size: 13px;
          color: var(--color-ink-soft);
          max-width: 280px;
        }

        .cart-items-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .cart-item-row {
          display: grid;
          grid-template-columns: 54px 1fr auto auto;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          border-radius: 2px;
        }

        .item-thumb {
          width: 54px;
          height: 54px;
          background: var(--color-paper);
          border-radius: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-hairline);
        }

        .item-info {
          display: flex;
          flex-direction: column;
        }

        .item-cat {
          font-size: 9px;
          color: var(--color-rose-deep);
        }

        .item-title {
          font-size: 14px;
          font-weight: 500;
          color: var(--color-ink);
          line-height: 1.2;
          margin-bottom: 2px;
        }

        .item-unit-price {
          font-size: 11px;
          color: var(--color-ink-soft);
        }

        .stepper-box {
          display: flex;
          align-items: center;
          background: var(--color-paper);
          border: 1px solid var(--border-hairline);
          border-radius: 2px;
        }

        .step-btn {
          background: none;
          border: none;
          padding: 6px 8px;
          cursor: pointer;
          color: var(--color-ink);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .step-btn:hover {
          background: var(--color-paper-alt);
          color: var(--color-green);
        }

        .step-qty {
          font-size: 12px;
          font-weight: 600;
          padding: 0 4px;
          min-width: 18px;
          text-align: center;
        }

        .item-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 6px;
        }

        .item-subtotal {
          font-family: var(--font-serif);
          font-size: 15px;
          font-weight: 600;
          color: var(--color-green);
        }

        .delete-item-btn {
          background: none;
          border: none;
          color: var(--color-ink-soft);
          cursor: pointer;
          padding: 2px;
          transition: color 0.2s ease;
        }

        .delete-item-btn:hover {
          color: var(--color-rose-deep);
        }

        .drawer-footer {
          padding: 20px 24px;
          background: var(--color-paper-alt);
          border-top: 1px solid var(--border-hairline);
        }

        .footer-summary-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 16px;
          font-weight: 500;
          margin-bottom: 4px;
        }

        .summary-total {
          font-family: var(--font-serif);
          font-size: 22px;
          font-weight: 600;
          color: var(--color-green-deep);
        }

        .delivery-note {
          font-size: 11px;
          color: var(--color-ink-soft);
          margin-bottom: 16px;
        }

        .checkout-action-btn {
          width: 100%;
          padding: 14px;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
};

export default CartDrawer;
