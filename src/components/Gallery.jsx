import Reveal from './Reveal.jsx';

const ITEMS = [
  { cls: 'g1 tall', tag: "Reception, Côte d'Ivoire" },
  { cls: 'g2', tag: 'Tasting, Private Dinner' },
  { cls: 'g3', tag: 'Candlelight Service' },
  { cls: 'g4', tag: 'Floral Styling' },
  { cls: 'g5 tall', tag: 'Harvest Gala' },
  { cls: 'g6', tag: "Chef's Table" },
];

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">Moments We've Set the Table For</div>
          <h2>From the gallery</h2>
        </Reveal>
        <Reveal className="gallery-grid">
          {ITEMS.map((item) => (
            <div className={`g-item ${item.cls}`} key={item.tag}>
              <span className="tag">{item.tag}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
