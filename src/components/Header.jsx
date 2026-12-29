import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const navClass = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={close} aria-label="Quen Stitches home">
          <img src="/images/logo.png" alt="Quen Stitches" className="brand-logo" width="1536" height="1024" />
        </Link>

        <button
          className={`menu-toggle ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(v => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-nav" className={`main-nav ${open ? 'open' : ''}`} aria-label="Primary">
          <NavLink to="/" end className={navClass} onClick={close}>Home</NavLink>
          <NavLink to="/services" className={navClass} onClick={close}>Services</NavLink>
          <NavLink to="/portfolio" className={navClass} onClick={close}>Portfolio</NavLink>
          <NavLink to="/reviews" className={navClass} onClick={close}>Reviews</NavLink>
          <NavLink to="/about" className={navClass} onClick={close}>About</NavLink>
          <NavLink to="/contact" className={navClass} onClick={close}>Contact</NavLink>
          <NavLink to="/track" className={navClass} onClick={close}>Track Order</NavLink>
          <NavLink to="/order" className={({ isActive }) => `nav-cta ${isActive ? 'active' : ''}`} onClick={close}>Place an Order</NavLink>
        </nav>
      </div>
    </header>
  );
}
