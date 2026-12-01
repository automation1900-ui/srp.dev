'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { PROCESS_PHASES } from '../data/portfolioData';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 85%'],
  });
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="process-section" id="process">
      <div className="container">
        <motion.div
          className="section-center-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <h2 className="section-heading-lg">From Idea to Launch</h2>
          <p className="section-subheading">
            A clear development process to turn your business requirements into a functional, user-friendly website.
          </p>
        </motion.div>

        <div className="timeline-container" ref={containerRef}>
          <div className="timeline-center-line" />
          <motion.div className="timeline-progress-fill" style={{ height }} />

          {PROCESS_PHASES.map((phase) => (
            <motion.div
              key={phase.number}
              className="timeline-item"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="timeline-badge">
                <div className="timeline-badge-inner">{phase.number}</div>
              </div>
              <div className="timeline-content-box">
                <div className="timeline-card tactile-press">
                  <h3 className="timeline-phase-title">{phase.title}</h3>
                  <p className="timeline-phase-desc">{phase.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
