import { Link } from 'react-router-dom';
import { IMAGES } from '../data/siteData';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Fashion Designer · Bespoke tailoring</p>
            <h1>Clothes that fit <em>you</em>, beautifully.</h1>
            <p className="lead">
              Quen Stitches designs and tailors custom pieces for every moment — with precision cutting, careful fitting and premium finishing.
            </p>
            <div className="btn-row hero-actions">
              <Link to="/order" className="btn btn-primary">Place an order</Link>
              <Link to="/services" className="btn btn-outline">Explore services</Link>
            </div>
            <div className="hero-trust" aria-label="Highlights">
              <span>Custom made to measure</span>
              <span>Premium finishing</span>
              <span>Reliable delivery</span>
            </div>
          </div>
          <div className="hero-media">
            <img src={IMAGES.hero} alt="A bespoke Quen Stitches fashion design" fetchPriority="high" decoding="async" />
            <div className="hero-media-note">
              <span className="note-label">Our priority</span>
              <p>Premium finishing in every stitch.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">Explore the studio</p>
            <h2>Every section, its own page.</h2>
            <p>Choose where you’d like to go — our services, recent creations, client reviews, or the story behind Quen Stitches.</p>
          </div>

          <div className="explore-grid">
            <Link to="/services" className="explore-card">
              <img src={IMAGES.gallery[1]} alt="Quen Stitches tailoring" loading="lazy" decoding="async" />
              <div className="explore-card-content">
                <p className="eyebrow">12 services</p>
                <h3>Services</h3>
                <p>From wedding dress design and suits to tailoring, pattern making and delivery.</p>
                <span className="text-link">View all services</span>
              </div>
            </Link>

            <Link to="/portfolio" className="explore-card">
              <img src={IMAGES.gallery[2]} alt="A Quen Stitches creation" loading="lazy" decoding="async" />
              <div className="explore-card-content">
                <p className="eyebrow">Our work</p>
                <h3>Portfolio</h3>
                <p>Real pieces made by Quen Stitches. Request a style in your own fabric and fit.</p>
                <span className="text-link">View portfolio</span>
              </div>
            </Link>

            <Link to="/reviews" className="explore-card">
              <img src={IMAGES.gallery[4]} alt="Quen Stitches finished outfit" loading="lazy" decoding="async" />
              <div className="explore-card-content">
                <p className="eyebrow">Client words</p>
                <h3>Reviews</h3>
                <p>What our customers say about our fit, finishing and delivery.</p>
                <span className="text-link">Read reviews</span>
              </div>
            </Link>
          </div>

          <div className="btn-row" style={{ justifyContent: 'center', marginTop: 40 }}>
            <Link to="/about" className="btn btn-outline">About the studio</Link>
            <Link to="/contact" className="btn btn-outline">Contact us</Link>
            <Link to="/track" className="btn btn-outline">Track an order</Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-band-inner">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2>Let’s make something beautiful for you.</h2>
            <p>Tell us about your occasion, your style, or the design you love. We’ll take it from there.</p>
          </div>
          <div className="cta-actions">
            <Link to="/order" className="btn btn-primary">Place an order</Link>
            <Link to="/services" className="btn btn-outline">See services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
