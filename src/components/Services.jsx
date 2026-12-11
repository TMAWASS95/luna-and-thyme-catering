import Reveal from './Reveal.jsx';

const SERVICES = [
  {
    num: '01',
    title: 'Weddings',
    desc: 'Multi-course tasting menus and late-night bites built around your timeline, not the other way around.',
    icon: (
      <path d="M12 2v8M8 6c0 2 1.5 3 4 3s4-1 4-3M6 22c1-6 2-9 6-9s5 3 6 9" />
    ),
  },
  {
    num: '02',
    title: 'Private Dinners',
    desc: "Intimate seated dinners at home or in a venue of your choosing, with a chef's table experience.",
    icon: <path d="M4 19h16M6 19V9l6-5 6 5v10M10 19v-6h4v6" />,
  },
  {
    num: '03',
    title: 'Corporate & Galas',
    desc: 'Polished large-format service for launches, benefits and year-end celebrations, 40 to 400 guests.',
    icon: <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-5h6v5" />,
  },
  {
    num: '04',
    title: 'Tasting Experiences',
    desc: 'A seasonal tasting series for hosts who want to design their menu, course by course, with the chef.',
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      </>
    ),
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">What We Offer</div>
          <h2>Catering, designed around your evening</h2>
        </Reveal>
      </div>
      <div className="wrap">
        <Reveal className="services-grid">
          {SERVICES.map((service) => (
            <div className="service-card" key={service.num}>
              <div className="num">{service.num}</div>
              <svg className="icon" viewBox="0 0 24 24">
                {service.icon}
              </svg>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
