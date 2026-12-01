'use client';

import { motion } from 'motion/react';
import { WHATSAPP_BASE } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-video-wrap">
        <video autoPlay loop muted playsInline preload="metadata">
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
            type="video/mp4"
          />
        </video>
      </div>
      <div className="hero-overlay" />
      <div className="hero-glow-orb" />

      <div className="hero-content">
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.15 }}
        >
          <div className="hero-pulse-dot" />
          <span style={{ color: 'rgba(255,255,255,0.65)' }}>SRP Developer &bull; SrpShourov</span>
          <span style={{ color: '#ffffff', fontWeight: 600 }}>Full-Stack &bull; 3D Web</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE, delay: 0.25 }}
        >
          Websites &amp; 3D Web Apps by SRP.dev (srpdev).
        </motion.h1>

        <motion.p
          className="hero-desc"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
        >
          Led by <strong>SrpShourov</strong> (<strong>Srp Shourov</strong> / <strong>Shourov Dev</strong> /{' '}
          <strong>SRP Web Developer</strong>) &mdash; engineering custom websites, React &amp; Next.js apps,
          WordPress &amp; Shopify e-commerce stores with bKash, SSLCommerz &amp; Stripe, and interactive 3D WebGL
          experiences in Bangladesh &amp; worldwide.
        </motion.p>

        <motion.div
          className="hero-cta-group"
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE, delay: 0.45 }}
        >
          <motion.a
            href={WHATSAPP_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-discuss-project tactile-press"
            whileTap={{ scale: 0.965 }}
          >
            <div className="btn-sheen" />
            <div className="btn-discuss-inner">Discuss Your Project</div>
          </motion.a>

          <motion.a
            href="#services"
            className="btn-explore-services tactile-press"
            whileTap={{ scale: 0.965 }}
          >
            Explore My Services
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
