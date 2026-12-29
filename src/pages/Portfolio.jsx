import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDesigns } from '../lib/store';
import { CATEGORIES } from '../data/siteData';

export default function Portfolio() {
  const all = getDesigns();
  const [filter, setFilter] = useState('All');
  const items = useMemo(() => filter === 'All' ? all : all.filter(d => d.category === filter), [all, filter]);

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>Portfolio</span></p>
          <p className="eyebrow">Our work</p>
          <h1>The portfolio.</h1>
          <p>Real creations from Quen Stitches. Love a look? Open it and request a similar piece made in your own fabric, colours and measurements.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filter-bar" aria-label="Filter designs by category">
            {CATEGORIES.map(cat => (
              <button key={cat} className={`filter-btn ${filter === cat ? 'active' : ''}`} onClick={() => setFilter(cat)} aria-pressed={filter === cat}>{cat}</button>
            ))}
          </div>

          {items.length === 0 ? (
            <div className="empty-state">
              <p>No pieces in this category yet. <Link to="/order?type=custom" className="text-link" style={{ display: 'inline-flex' }}>Request a custom design</Link>.</p>
            </div>
          ) : (
            <div className="grid-3">
              {items.map(design => (
                <Link to={`/portfolio/${design.id}`} className="design-card" key={design.id}>
                  <div className="design-card-media">
                    <img src={design.image} alt={design.name} loading="lazy" decoding="async" />
                  </div>
                  <div className="design-card-body">
                    <div className="design-card-meta">
                      <span className="design-card-cat">{design.category}</span>
                      <span className="design-card-price">Made to measure</span>
                    </div>
                    <h3>{design.name}</h3>
                    <p>{design.description.slice(0, 100)}…</p>
                    <div className="design-card-footer">
                      <span className="text-link">View look</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
