import { Link } from 'react-router-dom';
import { getSettings } from '../lib/store';

export default function Footer() {
  const BUSINESS = getSettings().business;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label="Quen Stitches home">
              <img src="/images/logo.png" alt="Quen Stitches" className="brand-logo" width="1536" height="1024" loading="lazy" decoding="async" />
            </Link>
            <p>{BUSINESS.description}</p>
          </div>

          <div className="footer-col">
            <h4>Studio</h4>
            <ul>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/reviews">Customer reviews</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col orders-col">
            <h4>Orders</h4>
            <ul>
              <li><Link to="/order">Place an order</Link></li>
              <li><Link to="/track">Track your order</Link></li>
              <li><Link to="/order?type=custom">Custom design request</Link></li>
              <li><Link to="/admin">Admin</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-contact-col">
            <h4>Get in touch</h4>
            <ul className="footer-contact">
              <li><a href={`tel:${BUSINESS.phone}`}>{BUSINESS.phoneDisplay}</a></li>
              <li><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
              <li><span>{BUSINESS.address}</span></li>
              <li><span>{BUSINESS.hours}</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">Instagram</a>
            <a href={BUSINESS.facebook} target="_blank" rel="noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
