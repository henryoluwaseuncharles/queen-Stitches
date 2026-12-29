import { Link } from 'react-router-dom';
import { REVIEWS, IMAGES } from '../data/siteData';

export default function Reviews() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>Reviews</span></p>
          <p className="eyebrow">Customer reviews</p>
          <h1>Worn and loved.</h1>
          <p>Real words from the people who trusted Queen Stitches with their outfits. Premium finishing is our major priority.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {REVIEWS.map(r => (
              <article className="review-card" key={r.id}>
                <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div>
                <p className="review-text">“{r.text}”</p>
                <div className="review-author">
                  <div className="review-avatar" aria-hidden="true">{r.name.charAt(0)}</div>
                  <div>
                    <strong>{r.name}</strong>
                    <span>{r.meta}</span>
                  </div>
                </div>
                {r.ownerReply && (
                  <div className="owner-reply">
                    <strong>{r.ownerReply.author}</strong>
                    <p style={{ margin: 0 }}>{r.ownerReply.text}</p>
                    <span className="reply-meta">{r.ownerReply.meta}</span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="detail-layout">
            <div className="detail-info">
              <p className="eyebrow">Your turn</p>
              <h2>Let’s make something you’ll love.</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginTop: 18, marginBottom: 28 }}>
                From first measurement to final delivery, we care about getting the fit and the finishing right. Send us your request and we’ll take it from there.
              </p>
              <div className="btn-row">
                <Link to="/order" className="btn btn-primary">Place an order</Link>
                <Link to="/portfolio" className="btn btn-outline">View portfolio</Link>
              </div>
            </div>
            <div className="detail-media">
              <img src={IMAGES.gallery[4]} alt="Finished Quen Stitches design" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
