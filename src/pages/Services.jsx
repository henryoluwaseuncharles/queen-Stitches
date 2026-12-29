import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getServices } from '../lib/store';
import { IMAGES, SERVICE_GROUPS, whatsappLink } from '../data/siteData';

export default function Services() {
  const all = getServices();
  const [group, setGroup] = useState('All');
  const services = useMemo(() => group === 'All' ? all : all.filter(s => s.group === group), [all, group]);

  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>Services</span></p>
          <p className="eyebrow">Queen Stitches · Fashion Designer</p>
          <h1>Our services.</h1>
          <p>Twelve thoughtful services covering design, tailoring, finishing and delivery. Every piece is made with precision and premium finishing.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="filter-bar" aria-label="Filter services by category">
            {SERVICE_GROUPS.map(g => (
              <button key={g} className={`filter-btn ${group === g ? 'active' : ''}`} onClick={() => setGroup(g)} aria-pressed={group === g}>{g}</button>
            ))}
          </div>

          <div className="grid-3">
            {services.map((s, i) => (
              <div className={`service-card group-${s.group.toLowerCase()}`} key={s.id}>
                <span className="service-num">{String(i + 1).padStart(2, '0')}</span>
                <span className={`service-badge group-${s.group.toLowerCase()}`}>{s.group}</span>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <ul className="service-points">
                  {s.points.map(p => <li key={p}>{p}</li>)}
                </ul>
                <Link to={`/order?type=service&service=${encodeURIComponent(s.name)}`} className="text-link">Request this service</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-gold">
        <div className="container">
          <div className="detail-layout">
            <div className="detail-media">
              <img src={IMAGES.gallery[3]} alt="Quen Stitches bespoke garment" loading="lazy" decoding="async" />
            </div>
            <div style={{ padding: '10px 0' }}>
              <p className="eyebrow">Not sure where to start?</p>
              <h2>Tell us what you need.</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginTop: 18, marginBottom: 28 }}>
                Whether it’s a wedding dress, a suit, a restyle or a completely new design, send us your idea. We’ll talk you through fabric, fit and timing, then give you a clear quote.
              </p>
              <div className="btn-row">
                <Link to="/order?type=custom" className="btn btn-primary">Start a custom request</Link>
                <a className="btn btn-outline" href={whatsappLink('Hello Quen Stitches, I would like to ask about your services.')} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
