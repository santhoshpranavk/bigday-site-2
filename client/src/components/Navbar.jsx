import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Menu, X, Flower2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalCount, setIsCartOpen } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky-header">
      <div className="nav-container">
        {/* Brand Logo */}
        <Link to="/" className="brand-logo" onClick={() => setMobileMenuOpen(false)}>
          <div className="logo-icon-bg">
            <Flower2 size={18} color="#FAF6ED" />
          </div>
          <div className="logo-text-group">
            <span className="logo-title">BigDay</span>
            <span className="logo-sub">WEDDING FLORALS</span>
          </div>
        </Link>

        {/* Center Nav Links (Desktop) */}
        <nav className="desktop-nav">
          <a href="#shop" className="nav-link">Shop Flowers</a>
          <a href="#categories" className="nav-link">Collections</a>
          <a href="#testimonials" className="nav-link">Real Weddings</a>
          <a href="#delivery" className="nav-link">Fresh Guarantee</a>
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">
          {/* Cart Icon */}
          <button
            className="cart-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Shopping Cart"
          >
            <ShoppingBag size={20} />
            {totalCount > 0 && <span className="cart-badge">{totalCount}</span>}
          </button>

          {/* Admin Link */}
          <Link
            to={isAuthenticated ? '/admin/dashboard' : '/admin'}
            className="admin-nav-link"
            title="Admin Portal"
          >
            <User size={16} />
            <span className="admin-text">{isAuthenticated ? 'Dashboard' : 'Admin'}</span>
          </Link>

          {/* Mobile Hamburger Toggle */}
          <button
            className="mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay">
          <nav className="mobile-nav-links">
            <a
              href="#shop"
              className="mobile-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Shop Flowers
            </a>
            <a
              href="#categories"
              className="mobile-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Collections
            </a>
            <a
              href="#testimonials"
              className="mobile-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Real Weddings
            </a>
            <a
              href="#delivery"
              className="mobile-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              Fresh Guarantee
            </a>
            <hr className="mobile-divider" />
            <Link
              to={isAuthenticated ? '/admin/dashboard' : '/admin'}
              className="mobile-admin-btn"
              onClick={() => setMobileMenuOpen(false)}
            >
              <User size={16} />
              {isAuthenticated ? 'Admin Dashboard' : 'Admin Portal Login'}
            </Link>
          </nav>
        </div>
      )}

      <style>{`
        .sticky-header {
          position: sticky;
          top: 0;
          z-index: 100;
          background-color: var(--color-green-deep);
          border-bottom: 1px solid rgba(176, 141, 87, 0.25);
          color: #FAF6ED;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          color: #FAF6ED;
        }

        .logo-icon-bg {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(176, 141, 87, 0.3);
          border: 1px solid var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .logo-text-group {
          display: flex;
          flex-direction: column;
        }

        .logo-title {
          font-family: var(--font-serif);
          font-size: 22px;
          font-weight: 600;
          letter-spacing: -0.02em;
          line-height: 1;
          color: #FAF6ED;
        }

        .logo-sub {
          font-family: var(--font-sans);
          font-size: 8px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--color-gold);
          margin-top: 2px;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 28px;
        }

        .nav-link {
          color: #FAF6ED;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.03em;
          transition: color 0.2s ease;
          opacity: 0.9;
        }

        .nav-link:hover {
          color: var(--color-gold);
          opacity: 1;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .cart-btn {
          position: relative;
          background: transparent;
          border: 1px solid rgba(250, 246, 237, 0.2);
          color: #FAF6ED;
          padding: 8px;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .cart-btn:hover {
          border-color: var(--color-gold);
          color: var(--color-gold);
          background: rgba(255, 255, 255, 0.05);
        }

        .cart-badge {
          position: absolute;
          top: -6px;
          right: -6px;
          background-color: var(--color-rose-deep);
          color: #FFF;
          font-size: 10px;
          font-weight: 700;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--color-green-deep);
        }

        .admin-nav-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: #FAF6ED;
          text-decoration: none;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 7px 12px;
          border: 1px solid rgba(176, 141, 87, 0.4);
          border-radius: 2px;
          transition: all 0.2s ease;
          background: rgba(176, 141, 87, 0.1);
        }

        .admin-nav-link:hover {
          background-color: var(--color-gold);
          color: var(--color-green-deep);
          border-color: var(--color-gold);
        }

        .mobile-hamburger {
          display: none;
          background: none;
          border: none;
          color: #FAF6ED;
          cursor: pointer;
          padding: 4px;
        }

        .mobile-menu-overlay {
          display: none;
          background-color: var(--color-green-deep);
          border-top: 1px solid rgba(250, 246, 237, 0.1);
          padding: 16px 20px 24px;
        }

        .mobile-nav-links {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .mobile-link {
          color: #FAF6ED;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
        }

        .mobile-divider {
          border: none;
          border-top: 1px solid rgba(250, 246, 237, 0.15);
          margin: 8px 0;
        }

        .mobile-admin-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--color-gold);
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }

        @media (max-width: 980px) {
          .desktop-nav {
            display: none;
          }
          .admin-text {
            display: none;
          }
          .mobile-hamburger {
            display: block;
          }
          .mobile-menu-overlay {
            display: block;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
