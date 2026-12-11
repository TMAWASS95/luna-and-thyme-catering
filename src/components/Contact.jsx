import { useState } from 'react';
import Reveal from './Reveal.jsx';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact">
      <div className="wrap contact-grid">
        <Reveal className="contact-info">
          <div className="eyebrow">Let's Talk Menus</div>
          <h2>Inquire about your date</h2>
          <p>
            Tell us a little about your event and we'll follow up within two business days with
            availability and a proposed tasting.
          </p>
          <div className="contact-detail">
            <div>
              <span>Studio</span>14 Rue des Lanternes, Montréal
            </div>
            <div>
              <span>Email</span>hello@lunaandthyme.example
            </div>
            <div>
              <span>Phone</span>(514) 555-0148
            </div>
          </div>
        </Reveal>
        <Reveal>
          {submitted ? (
            <div className="success-msg show">
              Thank you &mdash; your inquiry has been received. We'll be in touch within two
              business days.
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="field">
                  <input type="text" required placeholder=" " id="fname" />
                  <label htmlFor="fname">Full Name</label>
                </div>
                <div className="field">
                  <input type="email" required placeholder=" " id="femail" />
                  <label htmlFor="femail">Email</label>
                </div>
              </div>
              <div className="form-row">
                <div className="field">
                  <input type="date" required placeholder=" " id="fdate" />
                  <label htmlFor="fdate">Event Date</label>
                </div>
                <div className="field">
                  <select id="fguests" required defaultValue="">
                    <option value="" disabled hidden>
                      {' '}
                    </option>
                    <option>Under 50 guests</option>
                    <option>50–150 guests</option>
                    <option>150–300 guests</option>
                    <option>300+ guests</option>
                  </select>
                  <label htmlFor="fguests">Guest Count</label>
                </div>
              </div>
              <div className="field">
                <textarea placeholder=" " id="fmessage"></textarea>
                <label htmlFor="fmessage">Tell us about your event</label>
              </div>
              <div className="form-note">We'll never share your details. One inquiry, one reply.</div>
              <button type="submit" className="btn btn-solid" style={{ alignSelf: 'flex-start' }}>
                Send Inquiry
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
