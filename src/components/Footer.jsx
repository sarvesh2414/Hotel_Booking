import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">✦</div>
              <div>
                <span className="logo-name">Royal Rooms</span>
                <span className="logo-tagline">Premium Hotels</span>
              </div>
            </div>
            <p className="brand-desc">
              Discover and book the world's finest hotels. From heritage palaces to beachfront resorts — your perfect stay awaits.
            </p>
            <div className="social-links">
              {['𝕏', '𝔽', '📷', '▶'].map((icon, i) => (
                <button key={i} className="social-btn">{icon}</button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Explore</h4>
            <ul>
              <li><Link to="/hotels">All Hotels</Link></li>
              <li><Link to="/hotels?category=Luxury">Luxury</Link></li>
              <li><Link to="/hotels?category=Beach">Beach Resorts</Link></li>
              <li><Link to="/hotels?category=Heritage">Heritage</Link></li>
              <li><Link to="/hotels?category=Mountain">Mountain Retreats</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Cancellation Policy</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact</h4>
            <div className="contact-items">
              <div className="contact-item"><span>📍</span><span>Mumbai, India</span></div>
              <div className="contact-item"><span>📞</span><span>+91 98765 43210</span></div>
              <div className="contact-item"><span>✉️</span><span>hello@royalrooms.in</span></div>
              <div className="contact-item"><span>🕐</span><span>24/7 Support</span></div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Royal Rooms. Crafted with ❤️ in India. All rights reserved.</p>
          <div className="payment-icons">
            {['VISA', 'MC', 'UPI', 'GPay'].map(p => (
              <span key={p} className="pay-badge">{p}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background: var(--bg-alt);
          border-top: 1px solid var(--card);
          padding: 64px 0 0;
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 48px;
          padding-bottom: 48px;
        }
        .footer-logo {
          display: flex; align-items: center; gap: 12px; margin-bottom: 16px;
        }
        .logo-icon {
          width: 40px; height: 40px; border-radius: 10px;
          background: linear-gradient(135deg, #c9a84c, #a8873a);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem; color: var(--bg); font-weight: 900;
        }
        .logo-name { display: block; font-size: 1.2rem; font-weight: 800; color: var(--text-primary); line-height: 1.1; }
        .logo-tagline { display: block; font-size: 0.65rem; color: #c9a84c; letter-spacing: 0.1em; text-transform: uppercase; }
        .brand-desc { color: var(--text-secondary); font-size: 0.88rem; line-height: 1.7; margin-bottom: 20px; }
        .social-links { display: flex; gap: 10px; }
        .social-btn {
          width: 38px; height: 38px; border-radius: 10px;
          background: var(--card); border: 1px solid var(--border);
          color: var(--text-secondary); cursor: pointer; font-size: 1rem;
          display: flex; align-items: center; justify-content: center;
          transition: all 0.25s;
        }
        .social-btn:hover { background: rgba(201,168,76,0.1); border-color: rgba(201,168,76,0.4); color: #c9a84c; }
        .footer-col h4 {
          font-size: 0.85rem; font-weight: 700; color: var(--text-primary);
          text-transform: uppercase; letter-spacing: 0.08em;
          margin-bottom: 20px; position: relative; padding-bottom: 10px;
        }
        .footer-col h4::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 24px; height: 2px; background: #c9a84c; border-radius: 2px;
        }
        .footer-col ul { display: flex; flex-direction: column; gap: 10px; }
        .footer-col ul li a {
          color: var(--text-secondary); font-size: 0.88rem; transition: color 0.2s; text-decoration: none;
        }
        .footer-col ul li a:hover { color: #c9a84c; padding-left: 4px; }
        .contact-items { display: flex; flex-direction: column; gap: 12px; }
        .contact-item {
          display: flex; align-items: center; gap: 10px;
          color: var(--text-secondary); font-size: 0.88rem;
        }
        .footer-bottom {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 0;
          border-top: 1px solid var(--card);
        }
        .footer-bottom p { color: var(--text-muted); font-size: 0.85rem; }
        .payment-icons { display: flex; gap: 8px; }
        .pay-badge {
          padding: 4px 10px; background: var(--card); border: 1px solid var(--border);
          border-radius: 6px; font-size: 0.7rem; font-weight: 700;
          color: var(--text-secondary); letter-spacing: 0.05em;
        }
        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr; gap: 32px; }
          .footer-bottom { flex-direction: column; gap: 12px; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
