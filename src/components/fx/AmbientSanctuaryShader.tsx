import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

// Calm breathing organic shader strictly in Olive & Vine's Cream / Sage / Lavender / Stone palette
const FRAGMENT_SHADER = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform vec2 uResolution;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(1.0, uResolution.y), 1.0);
    vec2 st = (vUv - 0.5) * aspect;

    // Gentle cursor & scroll-linked drift
    vec2 mousePull = (uMouse - 0.5) * 0.28;
    float t = uTime * 0.09 + uScroll * 0.35;

    float q = fbm(st * 1.65 + vec2(t, -t * 0.7) + mousePull);
    float r = fbm(st * 2.1 + q * 1.45 + vec2(-t * 0.5, t * 0.4));

    vec3 cream = vec3(0.976, 0.965, 0.922);     // #F9F6EB
    vec3 sage = vec3(0.659, 0.725, 0.592);      // #A8B997
    vec3 lavender = vec3(0.784, 0.714, 0.855);  // #C8B6DA
    vec3 lilac = vec3(0.902, 0.851, 0.953);     // #E6D9F3 Soft Lilac
    vec3 mistyBlue = vec3(0.718, 0.831, 0.910); // #B7D4E8 Misty Blue
    vec3 honeyGold = vec3(0.902, 0.773, 0.478); // #E6C57A Honey Gold
    vec3 aquaSage = vec3(0.812, 0.902, 0.867);  // #CFE6DD Aqua Sage

    // Organic billowing watercolor cloud density across the textured cream paper
    float cloudBase = fbm(st * 1.35 + vec2(t * 0.7, -t * 0.5) + r * 0.65);
    float cloudWisp = smoothstep(0.30, 0.78, cloudBase);
    float edgeGlow = smoothstep(0.16, 0.95, length(vUv - vec2(0.5, 0.52)));

    float sageMix = smoothstep(0.36, 0.84, r) * (0.18 + edgeGlow * 0.14);
    float aquaMix = smoothstep(0.42, 0.88, 1.0 - r * 0.75) * 0.16;
    float mistMix = smoothstep(0.45, 0.90, q) * edgeGlow * 0.16;
    float goldMix = smoothstep(0.58, 0.94, cloudBase) * 0.09;
    float lavMix = (smoothstep(0.26, 0.82, q) * 0.36) + (cloudWisp * edgeGlow * 0.28);

    // Soft localized cursor aura (gentle lavender & honey gold bloom)
    float dist = length((vUv - uMouse) * aspect);
    float cursorAura = exp(-dist * 3.4) * 0.18;

    vec3 col = cream;
    col = mix(col, aquaSage, aquaMix);
    col = mix(col, mistyBlue, mistMix);
    col = mix(col, lilac, cloudWisp * 0.28);
    col = mix(col, sage, sageMix + cursorAura * 0.28);
    col = mix(col, lavender, clamp(lavMix + cursorAura * 0.75, 0.0, 0.62));
    col = mix(col, honeyGold, goldMix + cursorAura * 0.08);

    gl_FragColor = vec4(col, 0.96);
  }
`;

export const AmbientSanctuaryShader: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;

    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
        preserveDrawingBuffer: false,
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 0.35);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(window.innerWidth, window.innerHeight),
      },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let cachedMaxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const updateCachedBounds = () => {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const targetMouse = { x: 0.5, y: 0.5 };
    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = e.clientX / Math.max(1, window.innerWidth);
      targetMouse.y = 1 - e.clientY / Math.max(1, window.innerHeight);
    };

    const handleResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
      updateCachedBounds();
    };

    const docResizeObserver = new ResizeObserver(updateCachedBounds);
    docResizeObserver.observe(document.documentElement);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    let isContextLost = false;
    let lastFrameTs = 0;
    const clock = new THREE.Clock();

    const startLoop = () => {
      if (rafId || isContextLost || document.hidden) return;
      clock.start();
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      clock.stop();
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      stopLoop();
    };

    const handleContextRestored = () => {
      isContextLost = false;
      startLoop();
    };

    const renderLoop = (now: number) => {
      rafId = 0;
      if (isContextLost || document.hidden) return;
      // Pace ambient background mist cleanly to ~20fps so fast scroll & HD videos keep full GPU priority
      if (now - lastFrameTs < 48) {
        rafId = window.requestAnimationFrame(renderLoop);
        return;
      }
      lastFrameTs = now;
      uniforms.uTime.value += clock.getDelta();
      uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.06;
      uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.06;
      uniforms.uScroll.value = window.scrollY / cachedMaxScroll;

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);
    startLoop();

    return () => {
      stopLoop();
      docResizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
      renderer?.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer?.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      geometry.dispose();
      material.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === el) {
          el.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    />
  );
};
