'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { WHATSAPP_BASE } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function FinalCTA() {
  return (
    <section className="cta-final-section">
      <div className="cta-ambient-glow" />

      <motion.div
        className="container"
        style={{ position: 'relative', zIndex: 2 }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: EASE }}
      >
        <h2 className="cta-heading">Ready to Build Your Next Website?</h2>
        <p className="cta-subtext">
          Whether you need a new business website, an eCommerce store, or a custom web app &mdash; let&rsquo;s make it happen.
        </p>

        <div className="hero-cta-group">
          <a
            href={WHATSAPP_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-discuss-project tactile-press"
          >
            <div className="btn-sheen" />
            <div className="btn-discuss-inner">Discuss Your Project on WhatsApp</div>
          </a>

          <a href="#services" className="btn-explore-services tactile-press">
            Explore Services
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" className="brand-logo tactile-press" aria-label="SRP Developer Home">
              <div className="brand-logo-img">
                {imgFailed ? (
                  <b style={{ color: '#4EA3E0', fontSize: 16 }}>S</b>
                ) : (
                  <img
                    src="/favicon-96x96.png"
                    alt="SRP Developer by SrpShourov Logo"
                    width={36}
                    height={36}
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                  />
                )}
              </div>
              <div className="brand-text">
                <span className="brand-srp">SRP</span>
                <span className="brand-dev-chip">
                  dev<span className="brand-caret" />
                </span>
              </div>
            </a>
            <p className="footer-brand-p">
              SRP Developer (SRP Web / srpdev / SRP Web Solutions) &mdash; full-stack web development, 3D WebGL experiences, and custom digital solutions in Dhaka, Bangladesh &amp; worldwide by SrpShourov (Srp Shourov / Shourov Dev).
            </p>
          </div>

          <div>
            <h3 className="footer-h4">Explore</h3>
            <ul className="footer-links-list">
              <li><a href="#services" className="tactile-press">Services</a></li>
              <li><a href="#projects" className="tactile-press">Case Studies</a></li>
              <li><a href="#lab" className="tactile-press">3D WebGL Lab</a></li>
              <li><a href="#process" className="tactile-press">Process</a></li>
              <li><a href="#pricing" className="tactile-press">Pricing</a></li>
              <li><a href="#faq" className="tactile-press">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-h4">Get in Touch</h3>
            <ul className="footer-links-list">
              <li>
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press"
                  style={{ color: 'var(--accent-electric)', fontWeight: 600 }}
                >
                  WhatsApp: +880 1852-093429
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/share/1DHQYHYcpn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press"
                >
                  Facebook Page
                </a>
              </li>
              <li>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13.5px' }}>
                  Replies within 24 hours
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-h4">Connect</h3>
            <ul className="footer-links-list">
              <li>
                <a
                  href="https://github.com/automation1900-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press"
                >
                  GitHub Profile
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_BASE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press"
                >
                  Direct Chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div>
            &copy; 2026 <b>SRP Developer (SRP.dev &middot; SrpShourov)</b>. All rights reserved.
          </div>
          <div>Built for 95+ PageSpeed &amp; high conversions.</div>
        </div>
      </div>
    </footer>
  );
}

export function StickyCTA() {
  return (
    <div className="sticky-cta-dock" aria-label="Quick Contact Actions">
      <a href="#pricing" className="sticky-quote-btn tactile-press">
        View Pricing
      </a>
      <a
        href={`${WHATSAPP_BASE}?text=Hi%20SrpShourov%2C%20I%20would%20like%20to%20discuss%20a%20web%20project.`}
        target="_blank"
        rel="noopener noreferrer"
        className="sticky-wa-btn tactile-press"
        aria-label="Chat with SrpShourov on WhatsApp"
      >
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.64a11.92 11.92 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.19-1.24-6.19-3.51-8.41zm-8.46 18.35h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.61-.24-.37a9.92 9.92 0 0 1-1.52-5.27c0-5.48 4.46-9.94 9.95-9.94 2.65 0 5.15 1.03 7.03 2.91a9.88 9.88 0 0 1 2.91 7.03c0 5.49-4.46 9.95-9.95 9.95zm5.45-7.45c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
