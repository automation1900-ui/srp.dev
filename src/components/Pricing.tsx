'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { PRICING_TIERS, type CurrencyCode } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Pricing() {
  const [currency, setCurrency] = useState<CurrencyCode>('BDT');

  return (
    <section className="pricing-section" id="pricing">
      <div className="container">
        <motion.div
          className="section-center-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <h2 className="section-heading-lg">Simple Pricing. Real Solutions.</h2>
          <p className="section-subheading">
            Choose a plan that fits your business. From professional websites to complete e-commerce stores and custom web applications.
          </p>
        </motion.div>

        <div className="currency-switch-box">
          <label htmlFor="currencySelect">Choose your currency:</label>
          <select
            id="currencySelect"
            className="currency-dropdown tactile-press"
            aria-label="Choose pricing currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          >
            <option value="BDT">BDT (৳) &mdash; Bangladeshi Taka</option>
            <option value="USD">USD ($) &mdash; US Dollar</option>
            <option value="PKR">PKR (Rs.) &mdash; Pakistani Rupee</option>
            <option value="INR">INR (₹) &mdash; Indian Rupee</option>
          </select>
        </div>

        <div className="pricing-grid">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              className={`pricing-tier-card tactile-press${tier.featured ? ' featured' : ''}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, ease: EASE, delay: idx * 0.08 }}
            >
              <h3 className="pricing-tier-h3">{tier.title}</h3>
              <p className="pricing-tier-tagline">{tier.tagline}</p>
              <div className="pricing-tier-price" id={tier.id}>
                {tier.prices[currency]}
              </div>
              <p className="pricing-tier-subtext">{tier.subtext}</p>

              <ul className="pricing-list">
                {tier.features.map((feat) => (
                  <li key={feat} className="pricing-list-item">
                    <span className="pricing-check-icon">&#10003;</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <a
                href={tier.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`pricing-tier-btn tactile-press ${tier.featured ? 'white' : 'dark'}`}
              >
                {tier.ctaText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
