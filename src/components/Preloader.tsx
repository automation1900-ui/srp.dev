'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface PreloaderProps {
  onComplete: () => void;
}

const STATUS_MESSAGES = [
  { threshold: 0, text: 'Crafting digital precision...' },
  { threshold: 40, text: 'Preparing interactive experience...' },
  { threshold: 80, text: 'Welcome to SRP Developer' },
];

export function Preloader({ onComplete }: PreloaderProps) {
  const [percent, setPercent] = useState(0);
  const [visible, setVisible] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const isBot =
      /bot|google|crawler|spider|lighthouse|pagespeed|bingpreview/i.test(navigator.userAgent) ||
      Boolean(navigator.webdriver);

    if (isBot || sessionStorage.getItem('srp_preloaded')) {
      onComplete();
      return;
    }

    setVisible(true);
    document.body.classList.add('locked');
    let current = 0;
    const duration = 260;
    const intervalMs = 16;
    const step = 100 / (duration / intervalMs);

    const timer = window.setInterval(() => {
      current += step + Math.random() * 6.5;
      if (current >= 100) {
        current = 100;
        setPercent(100);
        window.clearInterval(timer);
        window.setTimeout(() => {
          sessionStorage.setItem('srp_preloaded', '1');
          setVisible(false);
          document.body.classList.remove('locked');
          onComplete();
        }, 70);
      } else {
        setPercent(Math.floor(current));
      }
    }, intervalMs);

    return () => {
      window.clearInterval(timer);
      document.body.classList.remove('locked');
    };
  }, [onComplete]);

  let statusText = STATUS_MESSAGES[0].text;
  for (let i = STATUS_MESSAGES.length - 1; i >= 0; i--) {
    if (percent >= STATUS_MESSAGES[i].threshold) {
      statusText = STATUS_MESSAGES[i].text;
      break;
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="luxury-preloader"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
        >
          <div className="preloader-glow-orb" />
          <div className="preloader-box">
            <div className="preloader-top-badge">
              <span className="hero-pulse-dot" />
              <span>SRP DEVELOPER &middot; DIGITAL STUDIO</span>
            </div>

            <div className="preloader-logo-ring">
              <div className="preloader-logo-inner">
                {imgFailed ? (
                  <b style={{ color: '#4EA3E0', fontSize: 24 }}>S</b>
                ) : (
                  <img
                    src="/favicon-192x192.png"
                    alt="SRP Developer (SrpShourov) Logo"
                    width={72}
                    height={72}
                    onError={() => setImgFailed(true)}
                  />
                )}
              </div>
            </div>

            <div className="preloader-counter-wrap">
              <span>{percent < 10 ? `0${percent}` : percent}</span>
              <span className="preloader-symbol">%</span>
            </div>

            <div className="preloader-bar-bg">
              <div className="preloader-bar-fill" style={{ width: `${percent}%` }} />
            </div>

            <div className="preloader-status-text">{statusText}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
