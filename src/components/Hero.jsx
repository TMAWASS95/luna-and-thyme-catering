export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="wrap hero-inner">
        <div className="eyebrow">Bespoke Catering &amp; Private Events</div>
        <h1>
          The taste
          <br />
          that <em>lingers</em>
        </h1>
        <p>
          Candlelit tablescapes, seasonal ingredients and a kitchen built for nocturnal weddings
          &mdash; crafted for hosts who want the evening remembered long after the last course.
        </p>
        <div className="hero-ctas">
          <a href="#menu" className="btn btn-solid">
            Explore Our Menus
          </a>
          <a href="#contact" className="btn">
            Book a Tasting
          </a>
        </div>
      </div>
      <div className="scroll-cue">
        <div className="scroll-line"></div> Scroll
      </div>
    </section>
  );
}
