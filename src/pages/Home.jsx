import { Link } from 'react-router-dom';
import { IMAGES } from '../data/siteData';
import SectionTiles from '../components/SectionTiles';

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
              <a href="#explore-sections" className="btn btn-primary">Explore all sections</a>
              <Link to="/order" className="btn btn-outline">Place an order</Link>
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

      <section id="explore-sections" className="section section-alt">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">The site menu</p>
            <h2>Everything we offer, at a glance.</h2>
            <p>Every section has its own dedicated page. Choose a tile below to go straight there — or open “All sections” from the menu at any time.</p>
          </div>
          <SectionTiles showImages />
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
