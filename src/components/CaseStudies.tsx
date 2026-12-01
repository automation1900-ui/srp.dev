'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CASE_STUDIES, WHATSAPP_BASE, type CaseStudy } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function CaseStudies() {
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCase(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <section className="projects-section" id="projects">
        <div className="container">
          <motion.div
            className="section-center-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <h2 className="section-heading-lg">Featured Case Studies</h2>
            <p className="section-subheading">
              Real-world architectures engineered for speed, seamless payments, and modern interactive experiences.
            </p>
          </motion.div>

          <div className="projects-grid">
            {CASE_STUDIES.map((cs, idx) => (
              <motion.article
                key={cs.id}
                className="project-card tactile-press"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, ease: EASE, delay: idx * 0.08 }}
              >
                <div className="project-mockup" role="img" aria-label={`${cs.title} UI Mockup`}>
                  <div className="project-mockup-bar">
                    <div className="project-mockup-dots">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="project-mockup-url">{cs.urlLabel}</span>
                  </div>
                  <div className="project-mockup-ui">
                    <div className="project-mockup-kpi">
                      <span>{cs.kpiLabel}</span>
                      <span style={{ color: cs.kpiColor }}>{cs.kpiValue}</span>
                    </div>
                    <div className="project-mockup-bars">
                      {cs.bars.map((heightPct, bIdx) => (
                        <span key={bIdx} style={{ height: `${heightPct}%` }} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="project-body">
                  <span className="project-category">{cs.category}</span>
                  <h3 className="project-title">{cs.title}</h3>
                  <p className="project-desc">{cs.description}</p>
                  <div className="project-tech-tags">
                    {cs.techTags.map((tag) => (
                      <span key={tag} className="project-tech-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-actions">
                    {cs.is3DLiveDemo ? (
                      <a href="#lab" className="project-btn-preview">
                        Launch 3D Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="project-btn-preview"
                        onClick={() => setActiveCase(cs)}
                      >
                        Live Preview
                      </button>
                    )}
                    <a
                      href={`${WHATSAPP_BASE}?text=${encodeURIComponent(cs.whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn-discuss"
                    >
                      Build Similar
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeCase && (
          <motion.div
            className="case-modal-backdrop open"
            role="dialog"
            aria-modal="true"
            aria-labelledby="caseModalTitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCase(null);
            }}
          >
            <motion.div
              className="case-modal"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            >
              <button
                type="button"
                className="case-modal-close tactile-press"
                aria-label="Close Preview"
                onClick={() => setActiveCase(null)}
              >
                &times;
              </button>
              <div className="project-category">{activeCase.category}</div>
              <h3 className="project-title" id="caseModalTitle" style={{ fontSize: 24, marginBottom: 12 }}>
                {activeCase.title}
              </h3>
              <p className="project-desc" style={{ marginBottom: 18 }}>
                {activeCase.modalDescription}
              </p>
              <div className="project-tech-tags">
                {activeCase.modalTags.map((tag) => (
                  <span key={tag} className="project-tech-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-actions" style={{ marginTop: 8 }}>
                <a
                  href={`${WHATSAPP_BASE}?text=${encodeURIComponent(
                    `Hi SrpShourov, I would like a live walkthrough of ${activeCase.title}`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn-preview"
                >
                  Request Live Walkthrough on WhatsApp
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
