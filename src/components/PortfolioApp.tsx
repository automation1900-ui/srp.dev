'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Preloader } from './Preloader';
import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { StoryMarquee } from './StoryMarquee';
import { TrustPillars } from './TrustPillars';
import { Services } from './Services';
import { CaseStudies } from './CaseStudies';
import { WhyChoose } from './WhyChoose';
import { ProcessTimeline } from './ProcessTimeline';
import { Pricing } from './Pricing';
import { FAQ } from './FAQ';
import { FinalCTA, Footer, StickyCTA } from './FooterAndCTA';

const LabFallback = () => (
  <section className="lab-section" id="lab">
    <div className="container">
      <div className="section-center-head">
        <h2 className="section-heading-lg">Interactive 3D WebGL Lab</h2>
        <p className="section-subheading">
          Hardware-accelerated 3D graphics rendered live on the GPU. Centered and responsive on every screen size.
        </p>
      </div>
      <div className="lab-canvas-container flex items-center justify-center">
        <span className="font-mono text-xs tracking-widest text-white/50">
          INITIALIZING 3D WEBGL STUDIO...
        </span>
      </div>
    </div>
  </section>
);

const WebGLStudio = dynamic(() => import('./WebGLStudio'), {
  ssr: false,
  loading: LabFallback,
});

function LazyWebGLSection() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || shouldLoad) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          obs.disconnect();
        }
      },
      { rootMargin: '420px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [shouldLoad]);

  return <div ref={sentinelRef}>{shouldLoad ? <WebGLStudio /> : <LabFallback />}</div>;
}

export function PortfolioApp() {
  const [, setPreloaderDone] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        'a, button, .service-card, .metric-card, .why-card, .timeline-card, .pricing-tier-card, .faq-box, .project-card',
      ) as HTMLElement | null;
      if (!target) return;

      if (navigator.vibrate) {
        try {
          navigator.vibrate(8);
        } catch {
          // ignore unsupported vibration
        }
      }

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.6;
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;

      target.style.position = target.style.position || 'relative';
      target.appendChild(ripple);

      window.setTimeout(() => {
        if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
      }, 700);
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className="scroll-progress-line"
        style={{ width: '100%', scaleX, transformOrigin: 'left' }}
      />

      <div className="bg-grid-mesh" />

      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />

      <main>
        <Hero />
        <StoryMarquee />
        <TrustPillars />
        <Services />
        <CaseStudies />
        <LazyWebGLSection />
        <WhyChoose />
        <ProcessTimeline />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
      <StickyCTA />
    </MotionConfig>
  );
}
