import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap about-grid">
        <Reveal className="about-art">
          <div className="frame-label">Chef Elian Moreau, Founder</div>
        </Reveal>
        <Reveal className="about-text">
          <div className="eyebrow">Our Philosophy</div>
          <h2>
            Food is the language
            <br />
            of a good night
          </h2>
          <p>
            Luna &amp; Thyme began with a single idea: dinner is the memory guests keep longest.
            For over a decade we've designed menus around candlelight, music and the particular
            magic of a late evening &mdash; sourcing from small growers, building courses that
            unfold slowly, and treating every wedding, gala and private dinner as its own story.
          </p>
          <div className="stat-row">
            <div className="stat">
              <h3>12+</h3>
              <span>Years Serving</span>
            </div>
            <div className="stat">
              <h3>480</h3>
              <span>Events Catered</span>
            </div>
            <div className="stat">
              <h3>98%</h3>
              <span>Return Clients</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
