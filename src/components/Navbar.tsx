'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { WHATSAPP_BASE } from '../data/portfolioData';

const GLYPHS = '!<>-_\\/[]{}=+*^?#________';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrambleText, setScrambleText] = useState('dev');
  const [imgFailed, setImgFailed] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const runScramble = useCallback(() => {
    const finalWord = 'dev';
    const len = finalWord.length;
    let frame = 0;
    const totalFrames = 18;

    const interval = window.setInterval(() => {
      frame++;
      let text = '';
      const progress = frame / totalFrames;

      for (let i = 0; i < len; i++) {
        if (i / len < progress * 1.3) {
          text += finalWord[i];
        } else {
          text += GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
        }
      }
      setScrambleText(text);

      if (frame >= totalFrames) {
        setScrambleText(finalWord);
        window.clearInterval(interval);
      }
    }, 45);
  }, []);

  useEffect(() => {
    const t1 = window.setTimeout(runScramble, 800);
    const t2 = window.setInterval(runScramble, 5500);
    return () => {
      window.clearTimeout(t1);
      window.clearInterval(t2);
    };
  }, [runScramble]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (stripRef.current && !stripRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`cuberto-navbar${scrolled ? ' -scrolled' : ''}${menuOpen ? ' -open' : ''}`}
      id="siteHeader"
    >
      <div className="island-strip" id="islandStrip" ref={stripRef}>
        <div className="island-bar">
          <a
            href="#home"
            className="brand-logo tactile-press"
            aria-label="SRP Developer (SRP.dev) Home"
            onMouseEnter={runScramble}
          >
            <div className="brand-logo-img">
              {imgFailed ? (
                <b style={{ color: '#4EA3E0', fontSize: 16 }}>S</b>
              ) : (
                <img
                  src="/favicon-96x96.png"
                  alt="SRP Developer by SrpShourov Logo"
                  width={36}
                  height={36}
                  onError={() => setImgFailed(true)}
                />
              )}
            </div>
            <div className="brand-text">
              <span className="brand-srp">SRP</span>
              <span className="brand-dev-chip">
                <span className="dev-scramble" data-scramble="dev">
                  {scrambleText}
                </span>
                <span className="brand-caret" />
              </span>
            </div>
          </a>

          <nav className="cuberto-navs" id="desktopNavs" aria-label="Main navigation">
            <div className={`cuberto-nav-item -has-dropdown${dropdownOpen ? ' -active' : ''}`}>
              <a
                href="#services"
                className="cuberto-nav-link tactile-press"
                aria-expanded={dropdownOpen}
                onClick={() => {
                  if (window.innerWidth < 900) {
                    setDropdownOpen((prev) => !prev);
                  }
                }}
              >
                <span className="nav__title">
                  <span data-text="Services">Services</span>
                </span>
                <svg className="nav__arrow" viewBox="0 0 32 19.28" aria-hidden="true">
                  <path
                    fill="none"
                    stroke="currentColor"
                    strokeMiterlimit="10"
                    strokeWidth="4"
                    d="m1.5 1.4 14.63 15 14.37-15"
                  />
                </svg>
              </a>

              <div className="cuberto-dropdown" id="servicesDropdown">
                <div className="dropdown-inner">
                  <a href="#services" className="drop-item">
                    <span className="drop-dot" />
                    <div className="drop-txt">
                      <strong>Custom Web Development</strong>
                      <small>High-converting apps &amp; responsive sites</small>
                    </div>
                  </a>
                  <a href="#lab" className="drop-item">
                    <span className="drop-dot" />
                    <div className="drop-txt">
                      <strong>Interactive 3D &amp; WebGL</strong>
                      <small>Three.js GPU-powered motion experiences</small>
                    </div>
                  </a>
                  <a href="#services" className="drop-item">
                    <span className="drop-dot" />
                    <div className="drop-txt">
                      <strong>Speed &amp; SEO Optimization</strong>
                      <small>95+ Google PageSpeed &amp; Core Web Vitals</small>
                    </div>
                  </a>
                  <a href="#services" className="drop-item">
                    <span className="drop-dot" />
                    <div className="drop-txt">
                      <strong>UI/UX Bug Fixing &amp; Redesign</strong>
                      <small>Turn outdated designs into modern luxury</small>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="cuberto-nav-item">
              <a href="#projects" className="cuberto-nav-link tactile-press">
                <span className="nav__title">
                  <span data-text="Projects">Projects</span>
                </span>
              </a>
            </div>

            <div className="cuberto-nav-item">
              <a href="#lab" className="cuberto-nav-link tactile-press">
                <span className="nav__title">
                  <span data-text="3D Lab">3D Lab</span>
                </span>
              </a>
            </div>

            <div className="cuberto-nav-item">
              <a href="#process" className="cuberto-nav-link tactile-press">
                <span className="nav__title">
                  <span data-text="Process">Process</span>
                </span>
              </a>
            </div>

            <div className="cuberto-nav-item">
              <a href="#pricing" className="cuberto-nav-link tactile-press">
                <span className="nav__title">
                  <span data-text="Pricing">Pricing</span>
                </span>
              </a>
            </div>

            <div className="cuberto-nav-item">
              <a href="#faq" className="cuberto-nav-link tactile-press">
                <span className="nav__title">
                  <span data-text="FAQ">FAQ</span>
                </span>
              </a>
            </div>
          </nav>

          <div className="island-actions">
            <a
              href={WHATSAPP_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cuberto-cta tactile-press"
            >
              <span className="nav__title">
                <span data-text="Get Started">Get Started</span>
              </span>
            </a>

            <button
              type="button"
              className="cuberto-toggle tactile-press"
              id="menuToggleBtn"
              aria-label="Toggle Navigation Menu"
              aria-expanded={menuOpen}
              onClick={(e) => {
                e.stopPropagation();
                setMenuOpen((prev) => !prev);
              }}
            >
              <span className="toggle-line top-line" />
              <span className="toggle-line bot-line" />
            </button>
          </div>
        </div>

        <div className="island-menu-drawer" id="islandMenuDrawer">
          <div className="drawer-inner">
            <div className="cuberto-menu-label">
              <span>Menu</span>
            </div>

            <div className="cuberto-menu-stack">
              <a href="#services" className="cuberto-stack-link tactile-press" onClick={closeMenu}>
                <span className="nav__title">
                  <span data-text="Services">Services</span>
                </span>
                <svg
                  className="stack-chevron"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 6l4 4 4-4" />
                </svg>
              </a>

              <a href="#projects" className="cuberto-stack-link tactile-press" onClick={closeMenu}>
                <span className="nav__title">
                  <span data-text="Projects">Projects</span>
                </span>
              </a>

              <a href="#lab" className="cuberto-stack-link tactile-press" onClick={closeMenu}>
                <span className="nav__title">
                  <span data-text="3D Lab">3D Lab</span>
                </span>
              </a>

              <a href="#process" className="cuberto-stack-link tactile-press" onClick={closeMenu}>
                <span className="nav__title">
                  <span data-text="Process">Process</span>
                </span>
              </a>

              <a href="#pricing" className="cuberto-stack-link tactile-press" onClick={closeMenu}>
                <span className="nav__title">
                  <span data-text="Pricing">Pricing</span>
                </span>
              </a>

              <a href="#faq" className="cuberto-stack-link tactile-press" onClick={closeMenu}>
                <span className="nav__title">
                  <span data-text="FAQ">FAQ</span>
                </span>
              </a>
            </div>

            <div className="cuberto-stack-action">
              <a
                href={WHATSAPP_BASE}
                target="_blank"
                rel="noopener noreferrer"
                className="cuberto-contacts-pill tactile-press"
                onClick={closeMenu}
              >
                <span className="nav__title">
                  <span data-text="Contacts">Contacts</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
