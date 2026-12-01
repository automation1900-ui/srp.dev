'use client';

import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function WhyChoose() {
  return (
    <section className="why-choose-section">
      <div className="container">
        <motion.div
          className="section-center-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <h2 className="section-heading-lg">
            Why Choose
            <br />
            SRP Developer (SRP.dev)?
          </h2>
        </motion.div>

        <div className="why-cards-track">
          <div className="why-line-bg" />
          <div className="why-line-laser" />

          <div className="why-grid">
            {WHY_CHOOSE_ITEMS.map((text, idx) => (
              <motion.div
                key={text}
                className="why-card tactile-press"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, ease: EASE, delay: (idx % 3) * 0.08 }}
                whileTap={{ scale: 0.965 }}
              >
                <span className="why-card-text">{text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
