import Reveal from './Reveal.jsx';

const STARTERS = [
  { name: 'Charred Fig & Burrata', desc: 'Aged balsamic, toasted walnut, wildflower honey', price: 22 },
  { name: 'Smoked Trout Tartare', desc: 'Crème fraîche, rye crisp, dill oil', price: 24 },
  { name: 'Roasted Beet Carpaccio', desc: 'Whipped goat cheese, citrus, pistachio', price: 19 },
];

const MAINS = [
  { name: 'Slow Roasted Lamb Rack', desc: 'Charred leek, red wine jus, rosemary salt', price: 46 },
  { name: 'Pan-Seared Halibut', desc: 'Saffron broth, fennel, heirloom potato', price: 42 },
  { name: 'Wild Mushroom Risotto', desc: 'Truffle, aged parmesan, crisped sage', price: 34 },
];

function MenuColumn({ title, items }) {
  return (
    <Reveal className="menu-col">
      <h3>{title}</h3>
      {items.map((item) => (
        <div className="menu-item" key={item.name}>
          <div>
            <div className="mi-name">{item.name}</div>
            <div className="mi-desc">{item.desc}</div>
          </div>
          <div className="mi-price">{item.price}</div>
        </div>
      ))}
    </Reveal>
  );
}

export default function Menu() {
  return (
    <section id="menu">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">Sample Menu</div>
          <h2>A late-evening tasting</h2>
          <p>
            A glimpse of a current seasonal menu &mdash; every event is composed fresh around your
            guests, your venue and the hour you plan to serve dessert.
          </p>
        </Reveal>
        <div className="menu-wrap">
          <MenuColumn title="To Begin" items={STARTERS} />
          <MenuColumn title="The Main Course" items={MAINS} />
        </div>
      </div>
    </section>
  );
}
