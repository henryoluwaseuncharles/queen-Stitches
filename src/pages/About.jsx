import { Link } from 'react-router-dom';
import { IMAGES } from '../data/siteData';

export default function About() {
  return (
    <>
      <div className="page-hero">
        <div className="container">
          <p className="breadcrumb"><Link to="/">Home</Link> <span className="sep">/</span> <span>About</span></p>
          <p className="eyebrow">About the studio</p>
          <h1>Premium finishing in every stitch.</h1>
          <p>Queen Stitches / Quen Stitches is a fashion design and tailoring studio built on reliability, precision and a genuine care for delivering perfection.</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="detail-layout">
            <div className="detail-media">
              <img src={IMAGES.gallery[1]} alt="Quen Stitches bespoke design" loading="lazy" decoding="async" />
            </div>
            <div style={{ padding: '10px 0' }}>
              <p className="eyebrow">Our story</p>
              <h2 style={{ marginBottom: 20 }}>Made for the way you want to feel.</h2>
              <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: 20 }}>
                We design and tailor clothing that fits properly, feels comfortable and looks beautifully finished. From children’s fashion and everyday wear to wedding dresses, suits and pageant looks, every piece gets the same attention to detail.
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: 20 }}>
                Our customers know us for prompt delivery, great customer service and reliable work — even when fittings are done remotely because of distance.
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: 28 }}>
                Quality tailoring isn’t rushed. We take time with the pattern, the cut and the final finish so your outfit feels right from the first wear.
              </p>
              <div className="btn-row">
                <Link to="/order" className="btn btn-primary">Place an order</Link>
                <Link to="/reviews" className="btn btn-outline">Read reviews</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-teal">
        <div className="container">
          <div className="section-heading centered"><p className="eyebrow">What we value</p><h2>The details matter here.</h2></div>
          <div className="grid-3">
            <div className="service-card group-craft">
              <h3>Premium finishing</h3>
              <p>Clean seams, careful detail and a finish you can feel — our major priority on every order.</p>
            </div>
            <div className="service-card group-bridal">
              <h3>Reliable delivery</h3>
              <p>We respect your deadline and keep you updated, so your piece arrives when you need it.</p>
            </div>
            <div className="service-card group-service">
              <h3>Great customer service</h3>
              <p>We listen, guide you on fabric and fit, and make the process easy wherever you are.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow">Let’s work together</p>
            <h2>Your next favourite outfit starts here.</h2>
            <p>Bring your idea, your occasion, or a design you love. We’ll make it yours.</p>
          </div>
          <div className="cta-actions">
            <Link to="/order" className="btn btn-primary">Place an order</Link>
            <Link to="/services" className="btn btn-outline">View services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
