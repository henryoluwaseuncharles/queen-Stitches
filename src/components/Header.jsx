import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  const navClass = ({ isActive }) => (isActive ? 'active' : '');

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Quen Stitches home">
          <img src="/images/logo.png" alt="Quen Stitches" className="brand-logo" width="1536" height="1024" />
        </Link>

        <nav className="main-nav" aria-label="Primary">
          <NavLink to="/services" className={navClass}>Services</NavLink>
          <NavLink to="/portfolio" className={navClass}>Portfolio</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
          <NavLink to="/track" className={navClass}>Track Order</NavLink>
        </nav>

        <NavLink to="/order" className={({ isActive }) => `btn btn-primary btn-sm nav-cta ${isActive ? 'active' : ''}`}>
          Place an Order
        </NavLink>
      </div>
    </header>
  );
}
