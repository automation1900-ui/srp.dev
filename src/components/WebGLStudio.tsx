import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';

const EASE = [0.16, 1, 0.3, 1] as const;
const SCENES = ['Cyber Orb', 'Holo Core', 'Quantum Matrix'] as const;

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

    // Scene 0: Cyber Neural Orb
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

    // Scene 1: Holographic Tech Core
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

    // Scene 2: Quantum Data Matrix
    const quantumMatrix = new THREE.Group();
    const qSphere = new THREE.Mesh(new THREE.SphereGeometry(0.68, 32, 32), matChromeCyan);
    const qKnot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.18, 0.05, 110, 14), matIridescentPurple);
    const qGimbal1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.03, 14, 100), matChromeCyan);
    const qGimbal2 = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.025, 14, 110), matWireCyan);
    qGimbal1.rotation.y = Math.PI / 3;
    qGimbal2.rotation.x = Math.PI / 3;
    quantumMatrix.add(qSphere, qKnot, qGimbal1, qGimbal2);

    const models = [cyberOrb, holoCore, quantumMatrix];
    models[1].visible = false;
    models[2].visible = false;
    models.forEach((m) => group.add(m));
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
            <span>THREE.JS &middot; PBR STUDIO 60 FPS</span>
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

          <div className="lab-hint">Drag to rotate &middot; Move cursor for gyro physics</div>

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
