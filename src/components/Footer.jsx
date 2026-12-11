export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">
              Luna <span>&amp;</span> Thyme
            </div>
            <p>Bespoke catering for weddings, private dinners and events that run late into the night.</p>
            <div className="f-social">
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </a>
              <a href="#" aria-label="Pinterest">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 17c1-3 1.5-5 1.5-7a2 2 0 114 0c0 2-1 4-1 5.5a1.5 1.5 0 003 .5" />
                </svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24">
                  <path d="M14 21v-7h2.5l.5-3H14V9a1.5 1.5 0 011.5-1.5H17V4.8c-.4-.05-1.3-.15-2.3-.15-2.3 0-3.7 1.4-3.7 3.9V11H8.5v3H11v7" />
                </svg>
              </a>
            </div>
          </div>
          <div className="f-col">
            <h4>Explore</h4>
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#process">Process</a>
          </div>
          <div className="f-col">
            <h4>Services</h4>
            <a href="#services">Weddings</a>
            <a href="#services">Private Dinners</a>
            <a href="#services">Corporate &amp; Galas</a>
            <a href="#services">Tastings</a>
          </div>
          <div className="f-col">
            <h4>Contact</h4>
            <a href="#contact">Inquire</a>
            <a href="#testimonials">Stories</a>
          </div>
        </div>
        <div className="footer-bottom">
          <div>&copy; 2026 Luna &amp; Thyme Catering Co. All rights reserved.</div>
          <div>Design inspired by an editorial, nocturnal wedding-caterer aesthetic.</div>
        </div>
      </div>
    </footer>
  );
}
