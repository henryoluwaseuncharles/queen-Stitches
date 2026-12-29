import { IMAGES } from '../data/siteData';

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Fashion Designer · Bespoke tailoring</p>
          <h1>Clothes that fit <em>you</em>, beautifully.</h1>
          <p className="lead">
            Quen Stitches designs and tailors custom pieces for every moment — with precision cutting, careful fitting and premium finishing.
          </p>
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
  );
}
