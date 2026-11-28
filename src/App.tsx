import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryMarquee } from './components/StoryMarquee';
import { TrustPillars } from './components/TrustPillars';
import { Services } from './components/Services';
import { CaseStudies } from './components/CaseStudies';
import { WhyChoose } from './components/WhyChoose';
import { ProcessTimeline } from './components/ProcessTimeline';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { FinalCTA, Footer, StickyCTA } from './components/FooterAndCTA';

const WebGLStudio = lazy(() => import('./components/WebGLStudio'));

export default function App() {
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
      {/* GPU-composited Top Scroll Progress Line */}
      <motion.div
        className="scroll-progress-line"
        style={{ width: '100%', scaleX, transformOrigin: 'left' }}
      />

      {/* Subtle Grid Mesh */}
      <div className="bg-grid-mesh" />

      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />

      <main>
        <Hero />
        <StoryMarquee />
        <TrustPillars />
        <Services />
        <CaseStudies />

        <Suspense
          fallback={
            <section className="lab-section" id="lab">
              <div className="container">
                <div className="lab-canvas-container flex items-center justify-center">
                  <span className="font-mono text-xs tracking-widest text-white/50">
                    INITIALIZING 3D WEBGL STUDIO...
                  </span>
                </div>
              </div>
            </section>
          }
        >
          <WebGLStudio />
        </Suspense>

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
