import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import SectionTiles from './SectionTiles';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);
  const close = () => setMenuOpen(false);
  const navClass = ({ isActive }) => (isActive ? 'active' : '');

  useEffect(() => { setMenuOpen(false); }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false); };
    const onClick = e => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header ${menuOpen ? 'menu-is-open' : ''}`} ref={headerRef}>
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close} aria-label="Quen Stitches home">
          <img src="/images/logo.png" alt="Quen Stitches" className="brand-logo" width="1536" height="1024" />
        </Link>

        <nav className="main-nav" aria-label="Primary">
          <NavLink to="/" end className={navClass} onClick={close}>Home</NavLink>
          <NavLink to="/services" className={navClass} onClick={close}>Services</NavLink>
          <NavLink to="/portfolio" className={navClass} onClick={close}>Portfolio</NavLink>
          <NavLink to="/reviews" className={navClass} onClick={close}>Reviews</NavLink>
          <NavLink to="/about" className={navClass} onClick={close}>About</NavLink>
          <NavLink to="/contact" className={navClass} onClick={close}>Contact</NavLink>
          <NavLink to="/track" className={navClass} onClick={close}>Track Order</NavLink>
        </nav>

        <div className="header-actions">
          <button
            className={`menu-trigger ${menuOpen ? 'active' : ''}`}
            aria-label="Browse all website sections"
            aria-expanded={menuOpen}
            aria-controls="sections-menu"
            onClick={() => setMenuOpen(v => !v)}
          >
            <span className="menu-trigger-icon" aria-hidden="true"><span /><span /><span /></span>
            <span className="menu-trigger-label">All sections</span>
          </button>
          <NavLink to="/order" className={({ isActive }) => `btn btn-primary btn-sm nav-cta ${isActive ? 'active' : ''}`} onClick={close}>
            Place an Order
          </NavLink>
        </div>
      </div>

      {menuOpen && (
        <div id="sections-menu" className="sections-menu" role="region" aria-label="All website sections">
          <div className="container">
            <div className="sections-menu-head">
              <div>
                <p className="eyebrow">Explore Quen Stitches</p>
                <h2>Everything on the website</h2>
                <p>Pick a section to jump straight there.</p>
              </div>
              <button className="sections-menu-close" onClick={close} aria-label="Close menu">×</button>
            </div>
            <SectionTiles onNavigate={close} />
          </div>
        </div>
      )}
    </header>
  );
}
