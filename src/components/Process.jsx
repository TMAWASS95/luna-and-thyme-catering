import Reveal from './Reveal.jsx';

const STEPS = [
  { num: '01', title: 'Consult', desc: 'We talk through your guests, venue and the feeling you want the evening to carry.' },
  { num: '02', title: 'Design', desc: 'A seasonal menu is drafted around your story, with options for every diet.' },
  { num: '03', title: 'Taste', desc: 'You and your partner sit down to the exact courses your guests will receive.' },
  { num: '04', title: 'Celebrate', desc: "Our team handles service start to finish, so you're free to enjoy the night." },
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <Reveal className="section-head">
          <div className="eyebrow">How We Work</div>
          <h2>From first taste to last toast</h2>
        </Reveal>
        <div className="process-grid">
          {STEPS.map((step) => (
            <Reveal className="process-step" key={step.num}>
              <div className="pnum">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
