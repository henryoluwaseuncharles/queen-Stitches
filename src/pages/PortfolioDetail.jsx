import { Link, useParams } from 'react-router-dom';
import { getDesigns } from '../lib/store';

export default function PortfolioDetail() {
  const { id } = useParams();
  const designs = getDesigns();
  const design = designs.find(d => d.id === id);

  if (!design) {
    return (
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <Link to="/portfolio">Portfolio</Link></p>
          <h1>Look not found</h1>
          <p>The piece you’re looking for may have been moved or removed.</p>
          <div style={{ marginTop: 24 }}><Link to="/portfolio" className="btn btn-primary">Back to portfolio</Link></div>
        </div>
      </div>
    );
  }

  const others = designs.filter(d => d.id !== design.id).slice(0, 3);

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb">
            <Link to="/">Home</Link> <span className="sep">/</span>
            <Link to="/portfolio">Portfolio</Link> <span className="sep">/</span>
            <span>{design.name}</span>
          </p>
          <p className="eyebrow">{design.category}</p>
          <h1>{design.name}</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <div className="detail-media">
              <img src={design.image} alt={design.name} />
            </div>
            <div className="detail-info">
              <p className="eyebrow detail-cat">Quen Stitches creation</p>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: 16 }}>{design.name}</h2>
              <p className="detail-price">Made to measure · Priced on request</p>
              <p className="detail-desc">{design.description}</p>

              <div className="detail-meta">
                <div className="detail-meta-row"><span>Fabric</span><span>{design.fabric}</span></div>
                <div className="detail-meta-row"><span>Timeline</span><span>{design.timeline}</span></div>
                <div className="detail-meta-row"><span>Category</span><span>{design.category}</span></div>
              </div>

              <div className="detail-actions">
                <Link to={`/order?design=${encodeURIComponent(design.id)}`} className="btn btn-primary">Request a similar design</Link>
                <Link to="/contact" className="btn btn-outline">Ask a question</Link>
              </div>

              <p className="detail-note">
                Every piece is made to order. We’ll review your request, confirm fabric and measurements, and send you a clear quote and timeline before you confirm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">More to love</p><h2>Other creations</h2></div>
            <div className="grid-3">
              {others.map(d => (
                <Link to={`/portfolio/${d.id}`} className="design-card" key={d.id}>
                  <div className="design-card-media"><img src={d.image} alt={d.name} loading="lazy" decoding="async" /></div>
                  <div className="design-card-body">
                    <div className="design-card-meta">
                      <span className="design-card-cat">{d.category}</span>
                      <span className="design-card-price">Made to measure</span>
                    </div>
                    <h3>{d.name}</h3>
                    <div className="design-card-footer"><span className="text-link">View look</span></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
