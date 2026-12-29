import { Link } from 'react-router-dom';
import { SECTIONS } from '../data/siteData';

export default function SectionTiles({ onNavigate, showImages = false }) {
  return (
    <div className="sections-grid">
      {SECTIONS.map(s => (
        <Link
          key={s.path}
          to={s.path}
          className={`section-tile tone-${s.tone} ${showImages && s.image ? 'has-photo' : ''}`}
          onClick={onNavigate}
        >
          {showImages && s.image && (
            <img className="section-tile-photo" src={s.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          )}
          <span className="section-tile-icon" aria-hidden="true">{s.icon}</span>
          <span className="section-tile-body">
            <strong>{s.title}</strong>
            <small>{s.desc}</small>
          </span>
          <span className="section-tile-arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}
