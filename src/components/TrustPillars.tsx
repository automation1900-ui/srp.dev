'use client';

import { motion } from 'motion/react';
import { TRUST_PILLARS, type TrustPillar } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

function PillarIcon({ icon }: { icon: TrustPillar['icon'] }) {
  switch (icon) {
    case 'speed':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'architecture':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case 'immersion':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      );
    case 'support':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
  }
}

export function TrustPillars() {
  return (
    <section className="metrics-section" aria-label="Engineering standards and trust pillars">
      <div className="container">
        <motion.div
          className="metrics-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <div>
            <div className="metrics-eyebrow">
              <span className="metrics-eyebrow-line" />
              <span className="metrics-eyebrow-text">Engineering Standards</span>
            </div>
            <h2 className="metrics-title">Built on trust, speed &amp; clean architecture.</h2>
          </div>
          <p className="metrics-header-desc">
            Every product by SrpShourov is engineered for real-world reliability, 95+ Google PageSpeed performance, and seamless conversions.
          </p>
        </motion.div>

        <div className="metrics-grid">
          {TRUST_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.tag}
              className="metric-card tactile-press"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: EASE, delay: idx * 0.07 }}
              whileTap={{ scale: 0.965 }}
            >
              <div className="metric-card-top">
                <span className="metric-card-tag">{pillar.tag}</span>
                <span className="metric-dot" />
              </div>
              <div className="metric-icon-badge" aria-hidden="true">
                <PillarIcon icon={pillar.icon} />
              </div>
              <h3 className="metric-headline">{pillar.title}</h3>
              <p className="metric-subdesc">{pillar.description}</p>
              <div className="metric-bar">
                <div className="metric-bar-fill" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
