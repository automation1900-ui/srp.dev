'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';

const EASE = [0.16, 1, 0.3, 1] as const;

const SCENES = [
  'Cyber Orb',
  'Holo Core',
  'Quantum Matrix',
  'Solar System',
  'Smartphone',
  'Laptop',
  'Smartwatch',
  'Coffee Mug',
  'Headphones',
  'Rocket',
  'Code </>',
  'Terminal',
  'Database',
  'CPU Chip',
  'Neural Git',
  'Server Rack',
  'API Gateway',
  'Mech Key',
  'Cyber Shield',
  'Docker Stack',
] as const;

export default function WebGLStudio() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const modelsRef = useRef<THREE.Group[]>([]);
  const targetRotRef = useRef({ x: 0, y: 0 });
  const targetZoomRef = useRef(1.0);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 640;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);

    let envRT: THREE.WebGLRenderTarget | null = null;
    try {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, 256, 128);
        grad.addColorStop(0, '#070b14');
        grad.addColorStop(0.28, '#4EA3E0');
        grad.addColorStop(0.5, '#ffffff');
        grad.addColorStop(0.72, '#a855f7');
        grad.addColorStop(1, '#050509');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 256, 128);
        const tex = new THREE.CanvasTexture(c);
        tex.mapping = THREE.EquirectangularReflectionMapping;
        const pmrem = new THREE.PMREMGenerator(renderer);
        envRT = pmrem.fromEquirectangular(tex);
        scene.environment = envRT.texture;
        tex.dispose();
        pmrem.dispose();
      }
    } catch {
      // ignore fallback
    }

    function createGlowTexture(innerColor: string, outerColor: string) {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      if (ctx) {
        const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, innerColor);
        g.addColorStop(0.35, outerColor);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(c);
    }

    const cyanGlowTex = createGlowTexture('rgba(255,255,255,0.95)', 'rgba(78,163,224,0.45)');
    const auraTex = createGlowTexture('rgba(78,163,224,0.42)', 'rgba(168,85,247,0.16)');

    const hemiLight = new THREE.HemisphereLight(0x78b8e8, 0x160c2e, 0.95);
    const keyLight = new THREE.DirectionalLight(0x4ea3e0, 2.3);
    keyLight.position.set(5, 5, 6);
    const rimLight = new THREE.DirectionalLight(0xa855f7, 2.0);
    rimLight.position.set(-5, -3, 4);
    const specLight = new THREE.PointLight(0xffffff, 1.8, 18);
    specLight.position.set(2, 3, 5);
    scene.add(hemiLight, keyLight, rimLight, specLight);

    const group = new THREE.Group();
    scene.add(group);

    const matChromeCyan = new THREE.MeshPhysicalMaterial({
      color: 0x4ea3e0,
      metalness: 0.88,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      emissive: 0x0a2942,
      emissiveIntensity: 0.55,
    });

    const matIridescentPurple = new THREE.MeshPhysicalMaterial({
      color: 0xa855f7,
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      emissive: 0x260947,
      emissiveIntensity: 0.5,
    });

    const matDarkMetal = new THREE.MeshPhysicalMaterial({
      color: 0x181c28,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
    });

    const matSilver = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      metalness: 0.92,
      roughness: 0.14,
      clearcoat: 1.0,
    });

    const matWireCyan = new THREE.MeshBasicMaterial({
      color: 0x78b8e8,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });

    const matPlasma = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x4ea3e0,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.2,
    });

    const bloomSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: auraTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.85,
      }),
    );
    bloomSprite.scale.set(5.4, 5.4, 1);
    group.add(bloomSprite);

    // 0: Cyber Neural Orb
    const cyberOrb = new THREE.Group();
    const orbInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 1), matPlasma);
    const orbShell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.38, 2), matWireCyan);
    const orbRing1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.045, 20, 120), matChromeCyan);
    const orbRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.032, 16, 120), matIridescentPurple);
    orbRing1.rotation.x = Math.PI / 2.6;
    orbRing2.rotation.y = Math.PI / 2.4;

    const orbNodes = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2;
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), matPlasma);
      node.position.set(Math.cos(angle) * 1.75, Math.sin(angle) * 1.75, 0);
      orbNodes.add(node);
    }
    orbRing1.add(orbNodes);
    cyberOrb.add(orbInner, orbShell, orbRing1, orbRing2);

    // 1: Holographic Tech Core
    const holoCore = new THREE.Group();
    const holoPrism = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.25, 0),
      new THREE.MeshPhysicalMaterial({
        color: 0x67c3ff,
        metalness: 0.9,
        roughness: 0.08,
        clearcoat: 1.0,
        flatShading: true,
        emissive: 0x16395c,
        emissiveIntensity: 0.7,
      }),
    );
    const holoCage = new THREE.Mesh(new THREE.IcosahedronGeometry(1.82, 1), matWireCyan);
    const holoRing = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.035, 16, 110), matIridescentPurple);
    holoRing.rotation.x = Math.PI / 2.2;
    holoCore.add(holoPrism, holoCage, holoRing);

    // 2: Quantum Data Matrix
    const quantumMatrix = new THREE.Group();
    const qSphere = new THREE.Mesh(new THREE.SphereGeometry(0.68, 32, 32), matChromeCyan);
    const qKnot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.18, 0.05, 110, 14), matIridescentPurple);
    const qGimbal1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.03, 14, 100), matChromeCyan);
    const qGimbal2 = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.025, 14, 110), matWireCyan);
    qGimbal1.rotation.y = Math.PI / 3;
    qGimbal2.rotation.x = Math.PI / 3;
    quantumMatrix.add(qSphere, qKnot, qGimbal1, qGimbal2);

    // 3: Solar System
    const solarSystem = new THREE.Group();
    const sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.55, 32, 32),
      new THREE.MeshStandardMaterial({
        color: 0xffb703,
        emissive: 0xfb8500,
        emissiveIntensity: 1.6,
        roughness: 0.3,
      }),
    );
    solarSystem.add(sunMesh);

    const planetConfigs = [
      { radius: 0.09, dist: 0.95, speed: 1.6, color: 0x94a3b8, emissive: 0x334155 },
      { radius: 0.13, dist: 1.32, speed: 1.15, color: 0xf4a261, emissive: 0x7c2d12 },
      { radius: 0.15, dist: 1.72, speed: 0.85, color: 0x4ea3e0, emissive: 0x0c4a6e, hasMoon: true },
      { radius: 0.11, dist: 2.1, speed: 0.65, color: 0xef4444, emissive: 0x7f1d1d },
      { radius: 0.22, dist: 2.58, speed: 0.42, color: 0xe9c46a, emissive: 0x713f12, hasRings: true },
    ];
    const solarPlanets: { pivot: THREE.Group; speed: number; moonPivot?: THREE.Group }[] = [];
    planetConfigs.forEach((cfg, idx) => {
      const orbitRing = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.dist, 0.009, 8, 96),
        new THREE.MeshBasicMaterial({ color: 0x4ea3e0, transparent: true, opacity: 0.22 }),
      );
      orbitRing.rotation.x = Math.PI / 2;
      solarSystem.add(orbitRing);

      const pivot = new THREE.Group();
      pivot.rotation.y = idx * 1.3;
      const planet = new THREE.Mesh(
        new THREE.SphereGeometry(cfg.radius, 24, 24),
        new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: cfg.emissive,
          emissiveIntensity: 0.45,
          roughness: 0.35,
          metalness: 0.25,
        }),
      );
      planet.position.x = cfg.dist;
      pivot.add(planet);

      let moonPivot: THREE.Group | undefined;
      if (cfg.hasMoon) {
        moonPivot = new THREE.Group();
        const moon = new THREE.Mesh(
          new THREE.SphereGeometry(0.045, 12, 12),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.5 }),
        );
        moon.position.x = 0.28;
        moonPivot.add(moon);
        planet.add(moonPivot);
      }

      if (cfg.hasRings) {
        const saturnRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.36, 0.035, 8, 48),
          new THREE.MeshStandardMaterial({ color: 0xfde68a, transparent: true, opacity: 0.78, roughness: 0.4 }),
        );
        saturnRing.rotation.x = Math.PI / 2.6;
        saturnRing.scale.z = 0.25;
        planet.add(saturnRing);
      }

      solarSystem.add(pivot);
      solarPlanets.push({ pivot, speed: cfg.speed, moonPivot });
    });
    solarSystem.rotation.x = 0.32;

    // 4: Modern Flagship Smartphone
    const smartphone = new THREE.Group();
    const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(1.38, 2.75, 0.16), matDarkMetal);
    const phoneBezel = new THREE.Mesh(new THREE.BoxGeometry(1.44, 2.81, 0.12), matSilver);
    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.24, 2.54),
      new THREE.MeshStandardMaterial({
        color: 0x091326,
        emissive: 0x164e82,
        emissiveIntensity: 0.9,
        roughness: 0.08,
        metalness: 0.4,
      }),
    );
    phoneScreen.position.z = 0.085;
    const uiCard1 = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.42), matPlasma);
    uiCard1.position.set(0, 0.58, 0.092);
    const uiCard2 = new THREE.Mesh(new THREE.PlaneGeometry(0.98, 0.65), matIridescentPurple);
    uiCard2.position.set(0, -0.1, 0.092);
    const camBump = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.56, 0.08), matDarkMetal);
    camBump.position.set(-0.32, 0.92, -0.1);
    const lens1 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 20), matChromeCyan);
    lens1.rotation.x = Math.PI / 2;
    lens1.position.set(-0.42, 1.04, -0.13);
    const lens2 = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 20), matChromeCyan);
    lens2.rotation.x = Math.PI / 2;
    lens2.position.set(-0.42, 0.78, -0.13);
    smartphone.add(phoneBezel, phoneBody, phoneScreen, uiCard1, uiCard2, camBump, lens1, lens2);

    // 5: Sleek Developer Laptop
    const laptop = new THREE.Group();
    const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.1, 1.85), matSilver);
    laptopBase.position.set(0, -0.55, 0.3);
    const keyboard = new THREE.Mesh(
      new THREE.PlaneGeometry(2.25, 0.85),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x1e3a5f, emissiveIntensity: 0.5 }),
    );
    keyboard.rotation.x = -Math.PI / 2;
    keyboard.position.set(0, -0.49, 0.05);
    const trackpad = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.5), matDarkMetal);
    trackpad.rotation.x = -Math.PI / 2;
    trackpad.position.set(0, -0.49, 0.82);

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, -0.5, -0.6);
    lidPivot.rotation.x = -0.3;
    const lidBack = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.75, 0.08), matDarkMetal);
    lidBack.position.set(0, 0.88, 0);
    const lidScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.48, 1.56),
      new THREE.MeshStandardMaterial({
        color: 0x06101e,
        emissive: 0x1a5696,
        emissiveIntensity: 0.85,
        roughness: 0.1,
      }),
    );
    lidScreen.position.set(0, 0.88, 0.045);
    for (let i = 0; i < 4; i++) {
      const codeBar = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1 + (i % 2) * 0.55, 0.09),
        i % 2 === 0 ? matPlasma : matIridescentPurple,
      );
      codeBar.position.set(-0.2, 1.25 - i * 0.25, 0.052);
      lidPivot.add(codeBar);
    }
    lidPivot.add(lidBack, lidScreen);
    laptop.add(laptopBase, keyboard, trackpad, lidPivot);
    laptop.rotation.x = 0.25;

    // 6: Smartwatch
    const smartwatch = new THREE.Group();
    const watchCase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.28, 36), matSilver);
    watchCase.rotation.x = Math.PI / 2;
    const watchBezel = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.07, 16, 48), matChromeCyan);
    watchBezel.position.z = 0.13;
    const watchFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.86, 36),
      new THREE.MeshStandardMaterial({ color: 0x040814, emissive: 0x0f2d52, emissiveIntensity: 0.8 }),
    );
    watchFace.position.z = 0.15;
    const watchStrapTop = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.05, 0.12), matDarkMetal);
    watchStrapTop.position.set(0, 1.32, -0.05);
    watchStrapTop.rotation.x = -0.18;
    const watchStrapBot = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.05, 0.12), matDarkMetal);
    watchStrapBot.position.set(0, -1.32, -0.05);
    watchStrapBot.rotation.x = 0.18;
    const watchHourHand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.03), matSilver);
    watchHourHand.position.set(0, 0.16, 0.17);
    const watchMinHand = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 0.03), matPlasma);
    watchMinHand.position.set(0.18, 0.18, 0.18);
    watchMinHand.rotation.z = -0.8;
    smartwatch.add(watchCase, watchBezel, watchFace, watchStrapTop, watchStrapBot, watchHourHand, watchMinHand);

    // 7: Developer Coffee Mug with Steam
    const coffeeMug = new THREE.Group();
    const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.84, 1.85, 36, 1, false), matDarkMetal);
    const mugRim = new THREE.Mesh(new THREE.TorusGeometry(0.91, 0.05, 16, 48), matChromeCyan);
    mugRim.rotation.x = Math.PI / 2;
    mugRim.position.y = 0.92;
    const mugHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.11, 16, 36, Math.PI),
      matChromeCyan,
    );
    mugHandle.rotation.z = -Math.PI / 2;
    mugHandle.position.set(0.88, 0.05, 0);
    const coffeeLiquid = new THREE.Mesh(
      new THREE.CircleGeometry(0.86, 32),
      new THREE.MeshStandardMaterial({ color: 0x3e1f0d, emissive: 0x7c3aed, emissiveIntensity: 0.25, roughness: 0.15 }),
    );
    coffeeLiquid.rotation.x = -Math.PI / 2;
    coffeeLiquid.position.y = 0.85;
    const steamRings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const steam = new THREE.Mesh(
        new THREE.TorusGeometry(0.28 + i * 0.12, 0.025, 10, 32),
        new THREE.MeshBasicMaterial({ color: 0x78b8e8, transparent: true, opacity: 0.45 - i * 0.1 }),
      );
      steam.rotation.x = Math.PI / 2;
      steam.position.y = 1.25 + i * 0.35;
      coffeeMug.add(steam);
      steamRings.push(steam);
    }
    coffeeMug.add(mugBody, mugRim, mugHandle, coffeeLiquid);
    coffeeMug.position.y = -0.3;

    // 8: Studio Wireless Headphones
    const headphones = new THREE.Group();
    const headband = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.11, 18, 56, Math.PI), matDarkMetal);
    headband.position.y = 0.25;
    const bandTrim = new THREE.Mesh(new THREE.TorusGeometry(1.33, 0.03, 12, 56, Math.PI), matChromeCyan);
    bandTrim.position.y = 0.25;
    const cupLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.42, 32), matDarkMetal);
    cupLeft.rotation.z = Math.PI / 2;
    cupLeft.position.set(-1.25, -0.05, 0);
    const cupRight = cupLeft.clone();
    cupRight.position.set(1.25, -0.05, 0);
    const ledLeft = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.04, 14, 36), matPlasma);
    ledLeft.rotation.y = Math.PI / 2;
    ledLeft.position.set(-1.47, -0.05, 0);
    const ledRight = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.04, 14, 36), matIridescentPurple);
    ledRight.rotation.y = Math.PI / 2;
    ledRight.position.set(1.47, -0.05, 0);
    headphones.add(headband, bandTrim, cupLeft, cupRight, ledLeft, ledRight);

    // 9: Aerospace Rocket
    const rocket = new THREE.Group();
    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.58, 1.85, 32), matSilver);
    const noseCone = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.85, 32), matChromeCyan);
    noseCone.position.y = 1.35;
    const windowRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 12, 24), matDarkMetal);
    windowRing.position.set(0, 0.35, 0.49);
    const windowGlass = new THREE.Mesh(new THREE.CircleGeometry(0.2, 24), matPlasma);
    windowGlass.position.set(0, 0.35, 0.51);
    for (let i = 0; i < 4; i++) {
      const finPivot = new THREE.Group();
      finPivot.rotation.y = (i * Math.PI) / 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 0.52), matIridescentPurple);
      fin.position.set(0, -0.7, 0.65);
      fin.rotation.x = 0.25;
      finPivot.add(fin);
      rocket.add(finPivot);
    }
    const thrusterFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.36, 0.95, 24),
      new THREE.MeshStandardMaterial({
        color: 0x78b8e8,
        emissive: 0x4ea3e0,
        emissiveIntensity: 1.8,
        transparent: true,
        opacity: 0.88,
      }),
    );
    thrusterFlame.rotation.x = Math.PI;
    thrusterFlame.position.y = -1.35;
    rocket.add(fuselage, noseCone, windowRing, windowGlass, thrusterFlame);
    rocket.rotation.z = -0.25;

    // 10: 3D Code Brackets </>
    const codeBrackets = new THREE.Group();
    const barGeo = new THREE.BoxGeometry(0.22, 0.95, 0.22);
    const leftTop = new THREE.Mesh(barGeo, matChromeCyan);
    leftTop.position.set(-1.05, 0.3, 0);
    leftTop.rotation.z = -0.68;
    const leftBot = new THREE.Mesh(barGeo, matChromeCyan);
    leftBot.position.set(-1.05, -0.3, 0);
    leftBot.rotation.z = 0.68;
    const rightTop = new THREE.Mesh(barGeo, matChromeCyan);
    rightTop.position.set(1.05, 0.3, 0);
    rightTop.rotation.z = 0.68;
    const rightBot = new THREE.Mesh(barGeo, matChromeCyan);
    rightBot.position.set(1.05, -0.3, 0);
    rightBot.rotation.z = -0.68;
    const slashMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.85, 0.22), matIridescentPurple);
    slashMesh.rotation.z = -0.34;
    const codeOrbitRing = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.028, 12, 96), matWireCyan);
    codeOrbitRing.rotation.x = Math.PI / 2.4;
    codeBrackets.add(leftTop, leftBot, rightTop, rightBot, slashMesh, codeOrbitRing);

    // 11: Holographic Dev Terminal
    const devTerminal = new THREE.Group();
    const termFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.78, 0.14), matDarkMetal);
    const termScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.38, 1.56),
      new THREE.MeshStandardMaterial({ color: 0x050a14, emissive: 0x0d2847, emissiveIntensity: 0.7 }),
    );
    termScreen.position.z = 0.075;
    const dotColors = [0xef4444, 0xeab308, 0x22c55e];
    dotColors.forEach((col, i) => {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 14, 14),
        new THREE.MeshBasicMaterial({ color: col }),
      );
      dot.position.set(-0.98 + i * 0.17, 0.63, 0.09);
      devTerminal.add(dot);
    });
    const cliLines = [
      { w: 1.45, y: 0.32, mat: matPlasma },
      { w: 1.85, y: 0.04, mat: matChromeCyan },
      { w: 1.15, y: -0.24, mat: matIridescentPurple },
      { w: 1.6, y: -0.52, mat: matChromeCyan },
    ];
    cliLines.forEach((ln) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(ln.w, 0.09, 0.04), ln.mat);
      bar.position.set(-1.0 + ln.w / 2, ln.y, 0.09);
      devTerminal.add(bar);
    });
    const termCursor = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.05), matPlasma);
    termCursor.position.set(0.74, -0.52, 0.1);
    devTerminal.add(termFrame, termScreen, termCursor);

    // 12: Cloud Database Stack
    const dbStack = new THREE.Group();
    const dbRings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const y = (i - 1) * 0.72;
      const tier = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.44, 36), matDarkMetal);
      tier.position.y = y;
      const glowBand = new THREE.Mesh(
        new THREE.TorusGeometry(1.16, 0.04, 14, 48),
        i === 1 ? matIridescentPurple : matChromeCyan,
      );
      glowBand.rotation.x = Math.PI / 2;
      glowBand.position.y = y + 0.12;
      const statusLed = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), matPlasma);
      statusLed.position.set(0.82, y, 0.82);
      dbStack.add(tier, glowBand, statusLed);
      dbRings.push(glowBand);
    }
    const dbCoreBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.9, 16), matWireCyan);
    dbStack.add(dbCoreBeam);

    // 13: CPU Microchip
    const cpuChip = new THREE.Group();
    const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(2.15, 2.15, 0.14), matDarkMetal);
    const ihsLid = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.38, 0.16), matSilver);
    ihsLid.position.z = 0.12;
    const siliconDie = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.08), matPlasma);
    siliconDie.position.z = 0.21;
    const cpuHalo = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.025, 12, 64), matIridescentPurple);
    cpuHalo.position.z = 0.18;
    for (let i = -2; i <= 2; i++) {
      const offset = i * 0.36;
      const pinTop = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.26, 0.06), matChromeCyan);
      pinTop.position.set(offset, 1.18, 0);
      const pinBot = pinTop.clone();
      pinBot.position.set(offset, -1.18, 0);
      const pinLeft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.06), matChromeCyan);
      pinLeft.position.set(-1.18, offset, 0);
      const pinRight = pinLeft.clone();
      pinRight.position.set(1.18, offset, 0);
      cpuChip.add(pinTop, pinBot, pinLeft, pinRight);
    }
    cpuChip.add(pcbBoard, ihsLid, siliconDie, cpuHalo);
    cpuChip.rotation.x = -0.25;

    // 14: Neural Git Commit Graph
    const neuralGit = new THREE.Group();
    const nodeCoords: [number, number, number][] = [
      [0, 1.25, 0],
      [-0.95, 0.45, 0.4],
      [0.95, 0.35, -0.4],
      [-0.55, -0.55, -0.5],
      [0.7, -0.5, 0.55],
      [0, -1.3, 0],
    ];
    const edges: [number, number][] = [
      [0, 1], [0, 2], [1, 3], [2, 4], [1, 4], [2, 3], [3, 5], [4, 5],
    ];
    nodeCoords.forEach((p, idx) => {
      const nodeMesh = new THREE.Mesh(
        new THREE.SphereGeometry(idx === 0 || idx === 5 ? 0.24 : 0.19, 24, 24),
        idx % 2 === 0 ? matPlasma : matIridescentPurple,
      );
      nodeMesh.position.set(p[0], p[1], p[2]);
      neuralGit.add(nodeMesh);
    });
    edges.forEach(([a, b]) => {
      const vA = new THREE.Vector3(...nodeCoords[a]);
      const vB = new THREE.Vector3(...nodeCoords[b]);
      const dist = vA.distanceTo(vB);
      const edge = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, dist, 10), matChromeCyan);
      edge.position.copy(vA).add(vB).multiplyScalar(0.5);
      edge.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vB.clone().sub(vA).normalize());
      neuralGit.add(edge);
    });
    const gitRing = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.025, 12, 96), matWireCyan);
    gitRing.rotation.x = Math.PI / 2.2;
    neuralGit.add(gitRing);

    // 15: Cloud Server Rack
    const serverRack = new THREE.Group();
    const rackChassis = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.55, 1.35), matDarkMetal);
    const rackFrame = new THREE.Mesh(new THREE.BoxGeometry(1.82, 2.62, 1.28), matWireCyan);
    const rackLeds: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const y = -0.82 + i * 0.55;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.36, 1.42), matSilver);
      blade.position.y = y;
      const led = new THREE.Mesh(
        new THREE.BoxGeometry(0.45, 0.06, 0.04),
        i % 2 === 0 ? matPlasma : matIridescentPurple,
      );
      led.position.set(-0.38, y, 0.72);
      serverRack.add(blade, led);
      rackLeds.push(led);
    }
    serverRack.add(rackChassis, rackFrame);

    // 16: API Gateway Hub
    const apiGateway = new THREE.Group();
    const apiCore = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.42, 6), matPlasma);
    apiCore.rotation.x = Math.PI / 2;
    const apiOuterRing = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.032, 14, 96), matChromeCyan);
    const apiEndpointNodes = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.12, 8), matChromeCyan);
      spoke.position.set(Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0);
      spoke.rotation.z = a - Math.PI / 2;
      const ep = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 18, 18),
        i % 2 === 0 ? matIridescentPurple : matChromeCyan,
      );
      ep.position.set(Math.cos(a) * 1.78, Math.sin(a) * 1.78, 0);
      apiEndpointNodes.add(spoke, ep);
    }
    apiGateway.add(apiCore, apiOuterRing, apiEndpointNodes);

    // 17: Mechanical Developer Keycap
    const mechKey = new THREE.Group();
    const keyBase = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.32, 1.9), matDarkMetal);
    keyBase.position.y = -0.65;
    const switchStem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.65, 16), matPlasma);
    switchStem.position.y = -0.25;
    const keycap = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 1.05, 0.78, 4), matChromeCyan);
    keycap.rotation.y = Math.PI / 4;
    keycap.position.y = 0.35;
    const rgbUnderglow = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.045, 14, 64), matIridescentPurple);
    rgbUnderglow.rotation.x = Math.PI / 2;
    rgbUnderglow.position.y = -0.5;
    mechKey.add(keyBase, switchStem, keycap, rgbUnderglow);
    mechKey.rotation.x = 0.32;

    // 18: Cyber Security Shield
    const cyberShield = new THREE.Group();
    const shieldPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 0.85, 0.24, 6), matChromeCyan);
    shieldPlate.rotation.x = Math.PI / 2;
    const shieldCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), matPlasma);
    shieldCore.position.z = 0.22;
    const shieldRing = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.032, 14, 72), matIridescentPurple);
    cyberShield.add(shieldPlate, shieldCore, shieldRing);

    // 19: Docker Cloud Container Stack
    const dockerStack = new THREE.Group();
    const dockPlatform = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 1.65), matSilver);
    dockPlatform.position.y = -0.68;
    const containerBlocks: THREE.Mesh[] = [];
    const blockOffsets: [number, number, number][] = [
      [-0.65, -0.25, 0.25],
      [0.05, -0.25, 0.25],
      [0.75, -0.25, 0.25],
      [-0.3, 0.32, 0.25],
      [0.4, 0.32, 0.25],
      [0.05, 0.88, 0.25],
    ];
    blockOffsets.forEach((posOffset, idx) => {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.46, 0.85),
        idx % 2 === 0 ? matChromeCyan : matIridescentPurple,
      );
      box.position.set(posOffset[0], posOffset[1], posOffset[2]);
      dockerStack.add(box);
      containerBlocks.push(box);
    });
    dockerStack.add(dockPlatform);

    const models = [
      cyberOrb,
      holoCore,
      quantumMatrix,
      solarSystem,
      smartphone,
      laptop,
      smartwatch,
      coffeeMug,
      headphones,
      rocket,
      codeBrackets,
      devTerminal,
      dbStack,
      cpuChip,
      neuralGit,
      serverRack,
      apiGateway,
      mechKey,
      cyberShield,
      dockerStack,
    ];
    models.forEach((m, idx) => {
      m.visible = idx === 0;
      group.add(m);
    });
    modelsRef.current = models;

    // Glowing Multi-Color Particle Field
    const particleCount = isMobile ? 220 : 420;
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    const cCyan = new THREE.Color(0x4ea3e0);
    const cPurple = new THREE.Color(0xa855f7);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 14;
      const mixColor = Math.random() > 0.38 ? cCyan : cPurple;
      cols[i * 3] = mixColor.r;
      cols[i * 3 + 1] = mixColor.g;
      cols[i * 3 + 2] = mixColor.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    const particleMesh = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: isMobile ? 0.16 : 0.14,
        map: cyanGlowTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(particleMesh);

    let baseZ = 6.6;
    let zoomFactor = 1.0;

    function updateSize() {
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const w = Math.round(rect.width) || wrap.clientWidth || 360;
      const h = Math.round(rect.height) || wrap.clientHeight || 400;
      if (w <= 0 || h <= 0) return;

      camera.aspect = w / h;
      if (camera.aspect < 1) {
        baseZ = Math.max(7.2, 5.8 / camera.aspect);
        camera.position.set(0, 0.22, baseZ * zoomFactor);
        group.scale.set(0.78, 0.78, 0.78);
      } else {
        baseZ = 6.5;
        camera.position.set(0, 0, baseZ * zoomFactor);
        group.scale.set(1.0, 1.0, 1.0);
      }

      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, true);
    }

    updateSize();
    window.addEventListener('resize', updateSize, { passive: true });
    const onOrient = () => window.setTimeout(updateSize, 120);
    window.addEventListener('orientationchange', onOrient);

    let resizeObs: ResizeObserver | null = null;
    if (window.ResizeObserver) {
      resizeObs = new ResizeObserver(updateSize);
      resizeObs.observe(wrap);
    }

    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let rotX = 0;
    let rotY = 0;
    let gyroOffsetX = 0;
    let gyroOffsetY = 0;
    const holoBadges = wrap.querySelectorAll<HTMLElement>('.lab-holo-badge');

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      wrap.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      gyroOffsetY = nx * 0.35;
      gyroOffsetX = ny * 0.25;

      holoBadges.forEach((badge) => {
        const depth = parseFloat(badge.getAttribute('data-depth') || '12');
        badge.style.transform = `translate3d(${-nx * depth}px, ${-ny * depth}px, 0)`;
      });

      if (!isDragging) return;
      targetRotRef.current.y += (e.clientX - lastX) * 0.008;
      targetRotRef.current.x += (e.clientY - lastY) * 0.006;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerLeave = () => {
      isDragging = false;
      gyroOffsetX = 0;
      gyroOffsetY = 0;
      holoBadges.forEach((badge) => {
        badge.style.transform = 'translate3d(0, 0, 0)';
      });
    };

    const stopDrag = () => {
      isDragging = false;
    };

    wrap.addEventListener('pointerdown', onPointerDown);
    wrap.addEventListener('pointermove', onPointerMove, { passive: true });
    wrap.addEventListener('pointerleave', onPointerLeave);
    wrap.addEventListener('pointerup', stopDrag);
    wrap.addEventListener('pointercancel', stopDrag);

    let isVis = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let t = 0;

    function renderLoop(now: number) {
      if (!isVis || document.hidden) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(renderLoop);

      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      t += dt;

      if (!isDragging) {
        targetRotRef.current.y += dt * 0.24;
      }

      rotX += (targetRotRef.current.x + gyroOffsetX - rotX) * 0.08;
      rotY += (targetRotRef.current.y + gyroOffsetY - rotY) * 0.08;
      zoomFactor += (targetZoomRef.current - zoomFactor) * 0.1;
      camera.position.z = baseZ * zoomFactor;

      group.rotation.x = rotX;
      group.rotation.y = rotY;

      specLight.position.x = Math.cos(t * 0.7) * 4.5;
      specLight.position.y = Math.sin(t * 0.5) * 3.5;

      if (cyberOrb.visible) {
        orbInner.rotation.y = -t * 0.45;
        orbShell.rotation.y = t * 0.28;
        orbRing1.rotation.z = t * 0.6;
        orbRing2.rotation.z = -t * 0.45;
      } else if (holoCore.visible) {
        holoPrism.rotation.y = t * 0.55;
        holoPrism.rotation.z = Math.sin(t * 0.8) * 0.2;
        holoCage.rotation.y = -t * 0.25;
        holoRing.rotation.z = t * 0.5;
      } else if (quantumMatrix.visible) {
        qKnot.rotation.z = t * 0.45;
        qGimbal1.rotation.x = t * 0.5;
        qGimbal2.rotation.y = -t * 0.4;
      } else if (solarSystem.visible) {
        sunMesh.rotation.y = t * 0.3;
        solarPlanets.forEach((p) => {
          p.pivot.rotation.y += dt * p.speed;
          if (p.moonPivot) p.moonPivot.rotation.y += dt * 2.4;
        });
      } else if (coffeeMug.visible) {
        steamRings.forEach((ring, idx) => {
          const cycle = ((t * 0.5 + idx * 0.33) % 1);
          ring.position.y = 1.05 + cycle * 1.1;
          ring.scale.setScalar(1 + cycle * 0.55);
          (ring.material as THREE.MeshBasicMaterial).opacity = (1 - cycle) * 0.45;
        });
      } else if (smartwatch.visible) {
        watchMinHand.rotation.z = -t * 0.6;
      } else if (rocket.visible) {
        thrusterFlame.scale.y = 0.85 + Math.sin(t * 18) * 0.2;
        rocket.position.y = Math.sin(t * 2.2) * 0.14;
      } else if (codeBrackets.visible) {
        slashMesh.rotation.y = t * 0.5;
        codeOrbitRing.rotation.z = t * 0.45;
      } else if (devTerminal.visible) {
        termCursor.visible = Math.floor(t * 2.4) % 2 === 0;
      } else if (dbStack.visible) {
        dbRings.forEach((r, idx) => {
          r.rotation.z = t * (0.4 + idx * 0.15);
        });
      } else if (cpuChip.visible) {
        cpuHalo.rotation.z = t * 0.55;
      } else if (neuralGit.visible) {
        gitRing.rotation.z = -t * 0.4;
      } else if (serverRack.visible) {
        rackLeds.forEach((led, idx) => {
          led.scale.x = 0.65 + Math.abs(Math.sin(t * 3.5 + idx)) * 0.55;
        });
      } else if (apiGateway.visible) {
        apiEndpointNodes.rotation.z = t * 0.4;
        apiCore.rotation.y = t * 0.8;
      } else if (mechKey.visible) {
        const press = Math.max(0, Math.sin(t * 2.5)) * 0.16;
        keycap.position.y = 0.35 - press;
      } else if (cyberShield.visible) {
        shieldCore.rotation.y = t * 0.85;
        shieldRing.rotation.z = -t * 0.5;
      } else if (dockerStack.visible) {
        containerBlocks.forEach((b, idx) => {
          b.position.y += Math.sin(t * 2.4 + idx) * 0.0018;
        });
      }

      bloomSprite.material.opacity = 0.72 + Math.sin(t * 2.1) * 0.14;
      particleMesh.rotation.y = t * 0.04;

      renderer.render(scene, camera);
    }

    function startLoop() {
      if (!rafId && isVis && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(renderLoop);
      }
    }

    const intObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVis = entry.isIntersecting;
          if (isVis) {
            updateSize();
            startLoop();
          }
        });
      },
      { threshold: 0.05 },
    );
    intObs.observe(wrap);

    const onVisChange = () => {
      if (!document.hidden && isVis) startLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);
    startLoop();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      intObs.disconnect();
      resizeObs?.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('orientationchange', onOrient);
      wrap.removeEventListener('pointerdown', onPointerDown);
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      wrap.removeEventListener('pointerup', stopDrag);
      wrap.removeEventListener('pointercancel', stopDrag);
      envRT?.dispose();
      cyanGlowTex.dispose();
      auraTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === wrap) {
        wrap.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleSceneChange = (idx: number) => {
    setActiveScene(idx);
    modelsRef.current.forEach((m, i) => {
      m.visible = i === idx;
    });
    targetRotRef.current = { x: 0, y: 0 };
  };

  return (
    <section className="lab-section" id="lab">
      <div className="container">
        <motion.div
          className="section-center-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <h2 className="section-heading-lg">Interactive 3D WebGL Lab</h2>
          <p className="section-subheading">
            Hardware-accelerated 3D graphics rendered live on the GPU. Centered and responsive on every screen size.
          </p>
        </motion.div>

        <div
          className="lab-canvas-container"
          id="webglBox"
          ref={wrapRef}
          role="region"
          aria-label="Interactive Three.js 3D Studio"
        >
          <div className="lab-center-glow" />

          <div className="lab-top-tag">
            <span className="hero-pulse-dot" />
            <span>THREE.JS &middot; 3D INTERACTIVE STUDIO</span>
          </div>

          <div
            className="lab-zoom-controls"
            id="labZoomControls"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lab-ctrl-btn tactile-press"
              aria-label="Zoom In 3D Scene"
              title="Zoom In"
              onClick={(e) => {
                e.stopPropagation();
                targetZoomRef.current = Math.max(0.66, targetZoomRef.current - 0.14);
              }}
            >
              +
            </button>
            <button
              type="button"
              className="lab-ctrl-btn tactile-press"
              aria-label="Zoom Out 3D Scene"
              title="Zoom Out"
              onClick={(e) => {
                e.stopPropagation();
                targetZoomRef.current = Math.min(1.42, targetZoomRef.current + 0.14);
              }}
            >
              &minus;
            </button>
            <button
              type="button"
              className="lab-ctrl-btn tactile-press"
              aria-label="Reset 3D View"
              title="Reset Camera"
              onClick={(e) => {
                e.stopPropagation();
                targetZoomRef.current = 1.0;
                targetRotRef.current = { x: 0, y: 0 };
              }}
            >
              &#8634;
            </button>
          </div>

          <div className="lab-holo-badges" id="labHoloBadges" aria-hidden="true">
            <div className="lab-holo-badge b1" data-depth="12">
              <span className="lab-holo-dot" />
              <span>React &middot; Next.js</span>
            </div>
            <div className="lab-holo-badge b2" data-depth="18">
              <span className="lab-holo-dot purple" />
              <span>Three.js &middot; WebGL</span>
            </div>
            <div className="lab-holo-badge b3" data-depth="15">
              <span className="lab-holo-dot purple" />
              <span>Node.js &middot; REST API</span>
            </div>
            <div className="lab-holo-badge b4" data-depth="10">
              <span className="lab-holo-dot" />
              <span>bKash &middot; Stripe</span>
            </div>
          </div>

          <div className="lab-hint">Drag to rotate &middot; Scroll selector for 20 3D models</div>

          <div
            className="lab-model-selector"
            id="modelControls"
            onPointerDown={(e) => e.stopPropagation()}
          >
            {SCENES.map((label, idx) => (
              <button
                key={label}
                type="button"
                className={`lab-btn tactile-press${activeScene === idx ? ' active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSceneChange(idx);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
