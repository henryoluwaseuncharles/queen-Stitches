import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-hero" style={{ minHeight: '50vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <p className="eyebrow">Page not found</p>
        <h1>This page doesn’t exist.</h1>
        <p>The link may be broken, or the page may have been moved.</p>
        <div className="btn-row" style={{ marginTop: 28 }}>
          <Link to="/" className="btn btn-primary">Go home</Link>
          <Link to="/portfolio" className="btn btn-outline">View portfolio</Link>
        </div>
      </div>
    </div>
  );
}
