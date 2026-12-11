import { useEffect, useState } from 'react';
import Reveal from './Reveal.jsx';

const TESTIMONIALS = [
  {
    quote:
      "Our guests are still talking about dinner. Luna & Thyme didn't just cater our wedding — they paced the whole night around the food, and it was the best decision we made.",
    name: 'Amara & Julien',
    role: 'Married October 2025, Villa Rosalind',
  },
  {
    quote:
      "Every course felt considered. It wasn't catering, it was choreography — service moved exactly when the room needed it to.",
    name: 'Daniel Whitfield',
    role: 'Private Dinner, 40 guests',
  },
  {
    quote: "We've used Luna & Thyme for three galas running. The kitchen never misses, even at four hundred covers.",
    name: 'Renata Clarke',
    role: 'Director, Hearth Foundation',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const current = TESTIMONIALS[index];

  return (
    <section id="testimonials">
      <Reveal className="wrap testi">
        <div className="quote-mark">&ldquo;</div>
        <blockquote>{current.quote}</blockquote>
        <div className="testi-name">{current.name}</div>
        <div className="testi-role">{current.role}</div>
        <div className="testi-dots">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={i === index ? 'active' : ''}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
