import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, MapPin, Phone, User, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/currency';

const CheckoutModal = ({ isOpen, onClose }) => {
  const { cart, totalPrice, clearCart } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    city: 'Mumbai',
    address: '',
    deliveryDate: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [completedOrder, setCompletedOrder] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!formData.customerName || !formData.phone || !formData.address || !formData.deliveryDate) {
      setError('Please fill in all delivery details.');
      return;
    }

    setLoading(true);

    try {
      const orderPayload = {
        customerName: formData.customerName,
        phone: formData.phone,
        city: formData.city,
        address: formData.address,
        deliveryDate: formData.deliveryDate,
        items: cart.map((item) => ({
          productId: item.productId,
          name: item.name,
          qty: item.qty,
          price: item.price
        })),
        total: totalPrice
      };

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to place order.');
      }

      setCompletedOrder(data);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCloseAll = () => {
    setCompletedOrder(null);
    setFormData({
      customerName: '',
      phone: '',
      city: 'Mumbai',
      address: '',
      deliveryDate: ''
    });
    setError(null);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-backdrop" onClick={handleCloseAll} />

      <div className="modal-card deckled-card">
        <button className="modal-close" onClick={handleCloseAll}>
          <X size={20} />
        </button>

        {completedOrder ? (
          /* Confirmation Success State */
          <div className="order-confirmation-box">
            <div className="success-icon">
              <CheckCircle2 size={54} color="#2E4034" />
            </div>
            <span className="eyebrow" style={{ color: '#B08D57' }}>ORDER CONFIRMED</span>
            <h2>Thank You, {completedOrder.customerName}!</h2>
            <p className="confirm-subtitle">
              Your wedding flower order has been successfully placed.
            </p>

            <div className="order-details-card">
              <div className="order-id-badge">
                <span className="id-label">ORDER ID</span>
                <span className="id-value">{completedOrder.orderId}</span>
              </div>

              <div className="summary-list">
                <div className="summary-row">
                  <span>Delivery Date:</span>
                  <strong>{completedOrder.deliveryDate}</strong>
                </div>
                <div className="summary-row">
                  <span>Destination:</span>
                  <strong>{completedOrder.address}, {completedOrder.city}</strong>
                </div>
                <div className="summary-row">
                  <span>Total Amount Paid:</span>
                  <strong className="price-highlight">{formatINR(completedOrder.total)}</strong>
                </div>
              </div>
            </div>

            <p className="note-text">
              Our floral artisans will prepare your blooms fresh on the morning of delivery. You will receive an SMS update on <strong>{completedOrder.phone}</strong>.
            </p>

            <button className="btn-primary" onClick={handleCloseAll} style={{ width: '100%', marginTop: '20px' }}>
              Return to Store
            </button>
          </div>
        ) : (
          /* Checkout Delivery Details Form */
          <div className="checkout-form-box">
            <div className="modal-header-text">
              <span className="eyebrow">FINAL STEP</span>
              <h2>Wedding Delivery Details</h2>
              <p>Please specify where and when your flowers should be hand-delivered.</p>
            </div>

            {error && <div className="error-alert">{error}</div>}

            <form onSubmit={handleSubmit} className="checkout-form">
              <div className="form-group">
                <label>
                  <User size={14} /> Full Name / Couple Name
                </label>
                <input
                  type="text"
                  name="customerName"
                  placeholder="e.g. Priya Sharma & Rohan Verma"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label>
                    <Phone size={14} /> Contact Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <MapPin size={14} /> Delivery City
                  </label>
                  <select name="city" value={formData.city} onChange={handleChange}>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Delhi NCR">Delhi NCR</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Jaipur">Jaipur</option>
                    <option value="Udaipur">Udaipur</option>
                    <option value="Goa">Goa</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Other">Other City</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>
                  <MapPin size={14} /> Venue / Home Delivery Address
                </label>
                <textarea
                  name="address"
                  rows="2"
                  placeholder="e.g. Grand Ballroom, The Taj Palace, Colaba"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <Calendar size={14} /> Wedding / Delivery Date
                </label>
                <input
                  type="date"
                  name="deliveryDate"
                  value={formData.deliveryDate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Order Total Overview */}
              <div className="checkout-total-box">
                <div className="total-label-group">
                  <span>Order Total ({cart.length} items)</span>
                  <span className="total-amount">{formatINR(totalPrice)}</span>
                </div>
              </div>

              <button type="submit" className="btn-primary submit-order-btn" disabled={loading}>
                {loading ? 'Processing Order...' : `Confirm & Place Order (${formatINR(totalPrice)})`}
              </button>
            </form>
          </div>
        )}
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          z-index: 300;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .modal-backdrop {
          position: absolute;
          inset: 0;
          background: rgba(36, 31, 26, 0.6);
          backdrop-filter: blur(3px);
        }

        .modal-card {
          position: relative;
          z-index: 301;
          background: var(--color-paper);
          width: 540px;
          max-width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          padding: 32px;
          border: 1px solid var(--color-gold);
        }

        .modal-close {
          position: absolute;
          top: 16px;
          right: 16px;
          background: none;
          border: none;
          color: var(--color-ink-soft);
          cursor: pointer;
          padding: 4px;
        }

        .modal-close:hover {
          color: var(--color-ink);
        }

        .modal-header-text h2 {
          font-size: 24px;
          color: var(--color-green-deep);
          margin: 4px 0 6px;
        }

        .modal-header-text p {
          font-size: 13px;
          color: var(--color-ink-soft);
          margin-bottom: 20px;
        }

        .error-alert {
          background: #FADBD8;
          color: #78281F;
          padding: 10px 14px;
          border-radius: 2px;
          font-size: 13px;
          margin-bottom: 16px;
          border: 1px solid #F5B7B1;
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 12px;
          font-weight: 600;
          color: var(--color-ink);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .form-group input,
        .form-group select,
        .form-group textarea {
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          padding: 10px 12px;
          font-family: var(--font-sans);
          font-size: 14px;
          color: var(--color-ink);
          border-radius: 2px;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          border-color: var(--color-gold);
          background: var(--color-paper);
        }

        .form-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .checkout-total-box {
          background: var(--color-paper-alt);
          padding: 14px 16px;
          border: 1px dashed var(--color-gold);
          margin-top: 6px;
        }

        .total-label-group {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 14px;
          font-weight: 500;
        }

        .total-amount {
          font-family: var(--font-serif);
          font-size: 20px;
          font-weight: 600;
          color: var(--color-green);
        }

        .submit-order-btn {
          width: 100%;
          padding: 14px;
          margin-top: 8px;
        }

        /* Confirmation state styling */
        .order-confirmation-box {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .success-icon {
          margin-bottom: 12px;
        }

        .order-confirmation-box h2 {
          font-size: 24px;
          margin: 4px 0 6px;
        }

        .confirm-subtitle {
          font-size: 14px;
          color: var(--color-ink-soft);
          margin-bottom: 20px;
        }

        .order-details-card {
          width: 100%;
          background: var(--color-paper-alt);
          border: 1px solid var(--border-hairline);
          padding: 20px;
          border-radius: 2px;
          text-align: left;
          margin-bottom: 16px;
        }

        .order-id-badge {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 12px;
          margin-bottom: 12px;
          border-bottom: 1px dashed var(--border-hairline);
        }

        .id-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.14em;
          color: var(--color-rose-deep);
        }

        .id-value {
          font-family: monospace;
          font-size: 16px;
          font-weight: 700;
          color: var(--color-green-deep);
        }

        .summary-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .price-highlight {
          font-family: var(--font-serif);
          font-size: 16px;
          color: var(--color-green);
        }

        .note-text {
          font-size: 12px;
          color: var(--color-ink-soft);
          line-height: 1.5;
        }

        @media (max-width: 580px) {
          .form-grid-2 {
            grid-template-columns: 1fr;
          }
          .modal-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default CheckoutModal;
