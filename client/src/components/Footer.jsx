import React from 'react';
import { Link } from 'react-router-dom';
import { Flower2, Heart, ShieldCheck, Truck, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* Trust highlights strip */}
        <div className="footer-highlights">
          <div className="highlight-item">
            <Truck size={20} color="#B08D57" />
            <div>
              <h4>Fresh Morning Delivery</h4>
              <p>Hand-delivered on your wedding date</p>
            </div>
          </div>
          <div className="highlight-item">
            <Heart size={20} color="#9C5C68" />
            <div>
              <h4>Artisanal Florists</h4>
              <p>Tailored arrangements by expert floral artists</p>
            </div>
          </div>
          <div className="highlight-item">
            <ShieldCheck size={20} color="#B08D57" />
            <div>
              <h4>100% Quality Promise</h4>
              <p>Fresh farm-plucked blooms guaranteed</p>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* 5-Column Grid */}
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <Flower2 size={22} color="#B08D57" />
              <span className="footer-title">BigDay</span>
            </div>
            <p className="footer-desc">
              Crafting unforgettable floral moments for Indian weddings. From grand bridal bouquets to subtle boutonnieres, every bloom tells your love story.
            </p>
            <span className="eyebrow" style={{ color: '#B08D57' }}>Est. 2026 • Bespoke Floral Studio</span>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Explore</h4>
            <ul className="footer-links">
              <li><a href="#shop">Shop All Flowers</a></li>
              <li><a href="#categories">Bridal Collections</a></li>
              <li><a href="#testimonials">Real Couples</a></li>
              <li><a href="#delivery">Delivery Guide</a></li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="footer-col">
            <h4 className="footer-col-title">Categories</h4>
            <ul className="footer-links">
              <li><a href="#shop">Bridal Bouquets</a></li>
              <li><a href="#shop">Bridesmaid Posies</a></li>
              <li><a href="#shop">Boutonnieres</a></li>
              <li><a href="#shop">Venue Centerpieces</a></li>
              <li><a href="#shop">Flower Crowns</a></li>
            </ul>
          </div>

          {/* Col 4: Wedding Guide */}
          <div className="footer-col">
            <h4 className="footer-col-title">Wedding Guide</h4>
            <ul className="footer-links">
              <li><a href="#delivery">Flower Care Tips</a></li>
              <li><a href="#delivery">Seasonal Availability</a></li>
              <li><a href="#delivery">Custom Palette Orders</a></li>
              <li><a href="#delivery">Venues We Support</a></li>
            </ul>
          </div>

          {/* Col 5: Portal & Legal */}
          <div className="footer-col">
            <h4 className="footer-col-title">Management</h4>
            <ul className="footer-links">
              <li><Link to="/admin">Admin Portal Login</Link></li>
              <li><Link to="/admin/dashboard">Store Dashboard</Link></li>
              <li className="footer-note">Staff access strictly protected</li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Bottom copyright & admin text link */}
        <div className="footer-bottom">
          <p>© 2026 BigDay Florals. All rights reserved. Crafted with care for your special day.</p>
          <Link to="/admin" className="footer-admin-link">
            Admin Access
          </Link>
        </div>
      </div>

      <style>{`
        .site-footer {
          background-color: var(--color-green-deep);
          color: #FAF6ED;
          padding: 60px 0 30px;
          border-top: 2px solid var(--color-gold);
        }

        .footer-highlights {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-bottom: 40px;
        }

        .highlight-item {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(250, 246, 237, 0.04);
          padding: 16px 20px;
          border: 1px solid rgba(176, 141, 87, 0.2);
          border-radius: 4px;
        }

        .highlight-item h4 {
          font-family: var(--font-serif);
          font-size: 16px;
          color: #FAF6ED;
          margin-bottom: 2px;
        }

        .highlight-item p {
          font-size: 12px;
          color: rgba(250, 246, 237, 0.7);
        }

        .footer-divider {
          border: none;
          border-top: 1px solid rgba(250, 246, 237, 0.12);
          margin: 30px 0;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
          gap: 30px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
        }

        .brand-col {
          padding-right: 20px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .footer-title {
          font-family: var(--font-serif);
          font-size: 24px;
          color: #FAF6ED;
        }

        .footer-desc {
          font-size: 13px;
          color: rgba(250, 246, 237, 0.75);
          margin-bottom: 16px;
          line-height: 1.6;
        }

        .footer-col-title {
          font-family: var(--font-serif);
          font-size: 16px;
          color: var(--color-gold);
          margin-bottom: 16px;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-links a {
          color: rgba(250, 246, 237, 0.8);
          text-decoration: none;
          font-size: 13px;
          transition: color 0.2s ease;
        }

        .footer-links a:hover {
          color: var(--color-gold);
        }

        .footer-note {
          font-size: 11px;
          color: rgba(250, 246, 237, 0.4);
          font-style: italic;
          margin-top: 4px;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          color: rgba(250, 246, 237, 0.6);
        }

        .footer-admin-link {
          color: var(--color-gold);
          text-decoration: none;
          font-size: 12px;
          font-weight: 500;
          opacity: 0.8;
          transition: opacity 0.2s ease;
        }

        .footer-admin-link:hover {
          opacity: 1;
          text-decoration: underline;
        }

        @media (max-width: 980px) {
          .footer-highlights {
            grid-template-columns: 1fr;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
          .brand-col {
            grid-column: 1 / -1;
          }
        }

        @media (max-width: 580px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 10px;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
