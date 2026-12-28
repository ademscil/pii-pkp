"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import gsap from "gsap";
import { Pause, Play, Compass, RotateCcw } from "lucide-react";

export type MonumentMode = "graduate" | "practitioner" | "consultant";

interface GeodeticMonumentProps {
  mode: MonumentMode;
}

const MODE_PRESETS: Record<
  MonumentMode,
  {
    tiltY: number;
    haloTiltX: number;
    haloTiltZ: number;
    haloScale: number;
    accentColor: number;
    emissiveIntensity: number;
    glowOpacity: number;
    charY: number;
    elevationLabel: string;
    azimuthLabel: string;
    datumLabel: string;
  }
> = {
  graduate: {
    tiltY: -6,
    haloTiltX: 0.28,
    haloTiltZ: -0.18,
    haloScale: 0.9,
    accentColor: 0x38bdf8,
    emissiveIntensity: 0.35,
    glowOpacity: 0.2,
    charY: 0,
    elevationLabel: "TAHAP 01 · PPI / RPL",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "24 SKS PROFESI",
  },
  practitioner: {
    tiltY: 0,
    haloTiltX: 0.42,
    haloTiltZ: 0.14,
    haloScale: 1.0,
    accentColor: 0xf97316,
    emissiveIntensity: 0.55,
    glowOpacity: 0.28,
    charY: -4,
    elevationLabel: "TAHAP 02 · IPP / IPM",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "FAIP 600–1200",
  },
  consultant: {
    tiltY: 6,
    haloTiltX: 0.58,
    haloTiltZ: 0.38,
    haloScale: 1.08,
    accentColor: 0xfb923c,
    emissiveIntensity: 0.72,
    glowOpacity: 0.36,
    charY: -8,
    elevationLabel: "TAHAP 03 · IPU / STRI",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "FAIP ≥ 3000",
  },
};

function createCompassDialTexture(): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    const fb = new THREE.CanvasTexture(canvas);
    fb.colorSpace = THREE.SRGBColorSpace;
    return fb;
  }

  const c = size / 2;
  const grad = ctx.createRadialGradient(c, c, 30, c, c, c);
  grad.addColorStop(0, "#1e293b");
  grad.addColorStop(0.6, "#0f172a");
  grad.addColorStop(0.92, "#111827");
  grad.addColorStop(1, "#0b1120");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(c, c, c - 4, 0, Math.PI * 2);
  ctx.fill();

  const rings = [145, 255, 360, 442, 480];
  rings.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      idx === 3 ? "rgba(249, 115, 22, 0.6)" : "rgba(148, 163, 184, 0.24)";
    ctx.lineWidth = idx === 3 ? 2.5 : 1.5;
    ctx.setLineDash(idx === 1 ? [8, 10] : []);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  for (let i = 0; i < 72; i++) {
    const deg = i * 5;
    const rad = ((deg - 90) * Math.PI) / 180;
    const isCard = deg % 90 === 0;
    const isMajor = deg % 15 === 0;
    ctx.beginPath();
    ctx.moveTo(
      c + Math.cos(rad) * (isCard ? 424 : isMajor ? 446 : 460),
      c + Math.sin(rad) * (isCard ? 424 : isMajor ? 446 : 460)
    );
    ctx.lineTo(c + Math.cos(rad) * 478, c + Math.sin(rad) * 478);
    ctx.strokeStyle = isCard
      ? "#f97316"
      : isMajor
        ? "rgba(226,232,240,0.72)"
        : "rgba(148,163,184,0.32)";
    ctx.lineWidth = isCard ? 4 : isMajor ? 2.5 : 1.5;
    ctx.stroke();
  }

  ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  [
    { deg: 0, text: "000° N", accent: true },
    { deg: 90, text: "090° E" },
    { deg: 180, text: "180° S" },
    { deg: 270, text: "270° W" },
  ].forEach(({ deg, text, accent }) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    ctx.fillStyle = accent ? "#fb923c" : "rgba(203,213,225,0.78)";
    ctx.fillText(text, c + Math.cos(rad) * 392, c + Math.sin(rad) * 392);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function GeodeticMonument({ mode }: GeodeticMonumentProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const characterWrapRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const modeRef = useRef<MonumentMode>(mode);
  const pausedRef = useRef(false);
  const offscreenRef = useRef(false);
  const controlsRef = useRef<{
    applyMode: (m: MonumentMode, immediate?: boolean) => void;
    resetView: () => void;
  } | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const preset = MODE_PRESETS[mode];

  useEffect(() => {
    modeRef.current = mode;
    controlsRef.current?.applyMode(mode, reducedMotion);
  }, [mode, reducedMotion]);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const stage = stageRef.current;
    const wrap = canvasWrapRef.current;
    const charWrap = characterWrapRef.current;
    const glowEl = glowRef.current;
    if (!host || !stage || !wrap || !charWrap) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
    }

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      textures.push(t);
      return t;
    };

    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let pmrem: THREE.PMREMGenerator | null = null;
    let roomEnv: RoomEnvironment | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let plinthGroup: THREE.Group | null = null;
    let haloGroup: THREE.Group | null = null;
    let orbitTrack: THREE.Mesh | null = null;
    let particles: THREE.Points | null = null;
    let matAccent: THREE.MeshStandardMaterial | null = null;

    if (renderer) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;

      const w0 = Math.max(wrap.clientWidth, 260);
      const h0 = Math.max(wrap.clientHeight, 320);
      renderer.setSize(w0, h0);
      renderer.domElement.className = "pointer-events-none block h-full w-full";
      renderer.domElement.setAttribute("aria-hidden", "true");
      wrap.appendChild(renderer.domElement);

      scene = new THREE.Scene();

      pmrem = new THREE.PMREMGenerator(renderer);
      roomEnv = new RoomEnvironment();
      envTarget = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envTarget.texture;
      scene.environmentIntensity = 0.72;

      camera = new THREE.PerspectiveCamera(32, w0 / h0, 0.1, 100);
      camera.position.set(0, 1.5, 8.35);
      camera.lookAt(0, -0.05, 0);

      const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x0b1120, 0.9);
      scene.add(hemi);
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
      keyLight.position.set(5, 8, 7);
      scene.add(keyLight);
      const rimOrange = new THREE.PointLight(0xf97316, 4.0, 18);
      rimOrange.position.set(-4.2, 2.2, 3.0);
      scene.add(rimOrange);

      const matDarkSteel = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          metalness: 0.85,
          roughness: 0.28,
        })
      );
      const matBrushedAlu = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xcbd5e1,
          metalness: 0.88,
          roughness: 0.22,
        })
      );
      matAccent = trackMat(
        new THREE.MeshStandardMaterial({
          color: MODE_PRESETS[modeRef.current].accentColor,
          metalness: 0.68,
          roughness: 0.24,
          emissive: MODE_PRESETS[modeRef.current].accentColor,
          emissiveIntensity: MODE_PRESETS[modeRef.current].emissiveIntensity,
        })
      );

      // 1. Machined Survey Compass Plinth directly beneath engineer's boots
      plinthGroup = new THREE.Group();
      plinthGroup.position.set(0, -1.78, 0);
      scene.add(plinthGroup);

      const latheProfile = [
        new THREE.Vector2(0.01, -0.14),
        new THREE.Vector2(1.58, -0.14),
        new THREE.Vector2(1.62, -0.1),
        new THREE.Vector2(1.62, -0.02),
        new THREE.Vector2(1.52, 0.045),
        new THREE.Vector2(1.36, 0.045),
        new THREE.Vector2(1.32, 0.08),
        new THREE.Vector2(0.01, 0.08),
      ];
      const baseMesh = new THREE.Mesh(
        trackGeo(new THREE.LatheGeometry(latheProfile, 72)),
        matDarkSteel
      );
      plinthGroup.add(baseMesh);

      const collarMesh = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.55, 0.022, 14, 72)),
        matBrushedAlu
      );
      collarMesh.rotation.x = Math.PI / 2;
      collarMesh.position.y = 0.04;
      plinthGroup.add(collarMesh);

      const dialTex = trackTex(createCompassDialTexture());
      const dialMesh = new THREE.Mesh(
        trackGeo(new THREE.CircleGeometry(1.3, 72)),
        trackMat(new THREE.MeshBasicMaterial({ map: dialTex, transparent: true }))
      );
      dialMesh.rotation.x = -Math.PI / 2;
      dialMesh.position.y = 0.086;
      plinthGroup.add(dialMesh);

      // 2. Sweeping 3D Telemetry Halo Rings behind the character
      haloGroup = new THREE.Group();
      haloGroup.position.set(0, 0.16, -0.95);
      scene.add(haloGroup);

      const mainHalo = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.92, 0.016, 12, 120)),
        trackMat(
          new THREE.MeshStandardMaterial({
            color: 0x64748b,
            metalness: 0.72,
            roughness: 0.3,
            transparent: true,
            opacity: 0.52,
          })
        )
      );
      haloGroup.add(mainHalo);

      const accentArc = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.92, 0.032, 14, 96, Math.PI * 0.62)),
        matAccent
      );
      haloGroup.add(accentArc);

      const innerArc = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.52, 0.012, 10, 96, Math.PI * 1.1)),
        trackMat(
          new THREE.MeshBasicMaterial({
            color: 0x94a3b8,
            transparent: true,
            opacity: 0.32,
          })
        )
      );
      innerArc.rotation.z = Math.PI * 0.65;
      haloGroup.add(innerArc);

      // Orbiting PII rhombus diamond nodes
      const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.08, 0));
      orbitTrack = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(1.92, 0.004, 6, 48)),
        trackMat(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }))
      );
      haloGroup.add(orbitTrack);
      [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((a) => {
        const node = new THREE.Mesh(nodeGeo, matAccent!);
        node.position.set(Math.cos(a) * 1.92, Math.sin(a) * 1.92, 0);
        orbitTrack!.add(node);
      });

      // Subtle floating coordinate depth dust particles
      const pCount = 48;
      const pPositions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        pPositions[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 4.4 - 2.2;
        pPositions[i * 3 + 1] = ((Math.cos(i * 78.233) * 12345.67 % 1) * 3.8) - 1.5;
        pPositions[i * 3 + 2] = -0.4 - Math.abs(Math.sin(i * 3.17)) * 1.8;
      }
      const pGeo = trackGeo(new THREE.BufferGeometry());
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
      const pMat = trackMat(
        new THREE.PointsMaterial({
          color: 0xfb923c,
          size: 0.045,
          transparent: true,
          opacity: 0.45,
          depthWrite: false,
        })
      );
      particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      haloGroup.rotation.set(
        MODE_PRESETS[modeRef.current].haloTiltX,
        0,
        MODE_PRESETS[modeRef.current].haloTiltZ
      );
      haloGroup.scale.setScalar(MODE_PRESETS[modeRef.current].haloScale);
      renderer.render(scene, camera);
    }

    // Apply pathway transitions smoothly with GSAP
    const applyMode = (m: MonumentMode, immediate = false) => {
      const cfg = MODE_PRESETS[m];
      if (immediate) {
        gsap.set(charWrap, { y: cfg.charY, rotationY: cfg.tiltY });
        if (glowEl) gsap.set(glowEl, { opacity: cfg.glowOpacity });
        if (haloGroup) {
          haloGroup.rotation.set(cfg.haloTiltX, 0, cfg.haloTiltZ);
          haloGroup.scale.setScalar(cfg.haloScale);
        }
        if (matAccent) {
          matAccent.color.setHex(cfg.accentColor);
          matAccent.emissive.setHex(cfg.accentColor);
          matAccent.emissiveIntensity = cfg.emissiveIntensity;
        }
        if (renderer && scene && camera) renderer.render(scene, camera);
        return;
      }

      gsap.to(charWrap, {
        y: cfg.charY,
        duration: 0.85,
        ease: "power3.out",
        overwrite: "auto",
      });
      if (glowEl) {
        gsap.to(glowEl, {
          opacity: cfg.glowOpacity,
          duration: 0.7,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (haloGroup) {
        gsap.to(haloGroup.rotation, {
          x: cfg.haloTiltX,
          z: cfg.haloTiltZ,
          duration: 1.0,
          ease: "power3.inOut",
          overwrite: "auto",
        });
        gsap.to(haloGroup.scale, {
          x: cfg.haloScale,
          y: cfg.haloScale,
          z: cfg.haloScale,
          duration: 0.9,
          ease: "expo.out",
          overwrite: "auto",
        });
      }
      if (matAccent) {
        const c = new THREE.Color(cfg.accentColor);
        gsap.to(matAccent.color, { r: c.r, g: c.g, b: c.b, duration: 0.55 });
        gsap.to(matAccent.emissive, { r: c.r, g: c.g, b: c.b, duration: 0.55 });
        gsap.to(matAccent, {
          emissiveIntensity: cfg.emissiveIntensity,
          duration: 0.55,
        });
      }
    };

    // Interactive pointer drag & smooth layered 3D parallax (zero React state loops!)
    let isDragging = false;
    let prevX = 0;
    let dragYaw = 0;
    let targetDragYaw = 0;
    let hoverX = 0;
    let hoverY = 0;
    let curHoverX = 0;
    let curHoverY = 0;

    const resetView = () => {
      targetDragYaw = 0;
      hoverX = 0;
      hoverY = 0;
      if (pausedRef.current || reducedMotion) {
        dragYaw = 0;
        gsap.set(charWrap, { rotationY: 0, rotationX: 0, x: 0 });
        if (renderer && scene && camera) renderer.render(scene, camera);
      }
    };

    controlsRef.current = { applyMode, resetView };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      stage.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        targetDragYaw = Math.max(-18, Math.min(18, targetDragYaw + dx * 0.14));
      } else {
        const rect = stage.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      stage.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      hoverX = 0;
      hoverY = 0;
    };

    stage.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (!renderer || !scene || !camera || !wrap) return;
      const w = Math.max(wrap.clientWidth, 240);
      const h = Math.max(wrap.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(wrap);

    // Pause WebGL/RAF automatically when scrolled off-screen
    const supportsContentVis = "contentVisibility" in document.documentElement.style;
    const onContentVis = (ev: Event) => {
      offscreenRef.current = Boolean((ev as Event & { skipped?: boolean }).skipped);
    };
    let ioFallback: IntersectionObserver | null = null;
    if (supportsContentVis) {
      host.addEventListener("contentvisibilityautostatechange", onContentVis);
    } else {
      ioFallback = new IntersectionObserver(
        (entries) => {
          const entry = entries.at(-1);
          if (entry) offscreenRef.current = !entry.isIntersecting;
        },
        { rootMargin: "150px" }
      );
      ioFallback.observe(host);
    }

    // Crisp GSAP entrance (final opacity stays 1 if reduced-motion)
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let introTl: gsap.core.Timeline | null = null;
    if (!mqReduced.matches) {
      introTl = gsap.timeline({ defaults: { ease: "expo.out" } });
      introTl.from(charWrap, {
        y: 26,
        scale: 0.94,
        duration: 1.0,
        clearProps: "scale",
      });
      if (plinthGroup) {
        introTl.from(plinthGroup.scale, { x: 0.72, z: 0.72, duration: 0.9 }, "<");
      }
      if (haloGroup) {
        introTl.from(haloGroup.scale, { x: 0.55, y: 0.55, z: 0.55, duration: 1.1 }, "-=0.8");
      }
    }

    // Render loop — strictly zero React state updates!
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (document.hidden || offscreenRef.current || pausedRef.current || mqReduced.matches) {
        return;
      }

      elapsed += dt;
      dragYaw += (targetDragYaw - dragYaw) * 0.08;
      curHoverX += (hoverX - curHoverX) * 0.06;
      curHoverY += (hoverY - curHoverY) * 0.06;

      // Subtle living 3D character tilt + gentle breathing float
      const rotY = MODE_PRESETS[modeRef.current].tiltY + dragYaw + curHoverX * 7;
      const rotX = -curHoverY * 3.5;
      const floatY = Math.sin(elapsed * 1.15) * 4;
      charWrap.style.transform = `perspective(1000px) translate3d(${curHoverX * 5}px, ${MODE_PRESETS[modeRef.current].charY + floatY}px, 0) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;

      // Counter-parallax WebGL halo + spinning compass plinth
      if (plinthGroup) {
        plinthGroup.rotation.y = elapsed * 0.1 + dragYaw * 0.025 + curHoverX * 0.12;
      }
      if (haloGroup && orbitTrack) {
        haloGroup.rotation.y = -curHoverX * 0.18 + Math.sin(elapsed * 0.35) * 0.12;
        orbitTrack.rotation.z = elapsed * 0.24;
      }
      if (particles) {
        particles.rotation.y = elapsed * 0.05 + curHoverX * 0.08;
      }
      if (renderer && scene && camera) {
        renderer.render(scene, camera);
      }
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      introTl?.kill();
      gsap.killTweensOf([charWrap]);
      if (glowEl) gsap.killTweensOf(glowEl);
      if (haloGroup) gsap.killTweensOf([haloGroup.rotation, haloGroup.scale]);
      if (matAccent) gsap.killTweensOf([matAccent, matAccent.color, matAccent.emissive]);
      controlsRef.current = null;
      resizeObserver.disconnect();
      ioFallback?.disconnect();
      if (supportsContentVis) {
        host.removeEventListener("contentvisibilityautostatechange", onContentVis);
      }
      stage.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointerleave", onPointerLeave);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget?.dispose();
      roomEnv?.dispose();
      pmrem?.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === wrap) {
          wrap.removeChild(renderer.domElement);
        }
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={hostRef}
      style={{
        contentVisibility: "auto",
        containIntrinsicSize: "auto none auto 540px",
      }}
      className="relative flex w-full max-w-[460px] flex-col items-center justify-center mx-auto"
    >
      {/* Interactive Hybrid Stage: WebGL Plinth/Halo + High-Craft 3D Engineer Character */}
      <div
        ref={stageRef}
        className="relative flex h-[480px] w-full items-end justify-center overflow-visible cursor-grab active:cursor-grabbing sm:h-[520px]"
      >
        {/* Soft luminous ambient backlight separating midnight navy trousers from #0B1120 stage */}
        <div
          ref={glowRef}
          aria-hidden="true"
          style={{ opacity: preset.glowOpacity }}
          className="pointer-events-none absolute inset-x-10 top-12 bottom-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.22)_0%,rgba(249,115,22,0.16)_46%,transparent_72%)] blur-2xl"
        />

        {/* Real-time Three.js Compass Plinth & Orbiting Telemetry Halo */}
        <div
          ref={canvasWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        />

        {/* Clean fallback disc if WebGL fails */}
        {webglFailed && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 h-12 w-64 rounded-full border border-slate-600/70 bg-slate-900/80 shadow-[0_0_40px_rgba(249,115,22,0.25)]"
          />
        )}

        {/* Feature-Animation Quality Engineer Character (True transparent alpha PNG) */}
        <div
          ref={characterWrapRef}
          className="relative z-10 flex h-[90%] w-full items-end justify-center pb-5 will-change-transform pointer-events-none select-none"
        >
          <Image
            src="/images/engineer-pangkalpinang.png"
            alt="Karakter 3D Insinyur Sipil PII Cabang Pangkalpinang memegang blueprint jembatan rangka"
            width={1024}
            height={1536}
            priority
            quality={92}
            sizes="(max-width: 640px) 420px, 520px"
            className="h-full w-auto object-contain [filter:drop-shadow(0_16px_26px_rgba(2,6,23,0.72))_drop-shadow(0_0_24px_rgba(148,163,184,0.16))]"
          />
        </div>
      </div>

      {/* Geodetic HUD Metadata Footer */}
      <div className="mt-2 flex w-full items-center justify-between gap-2 border-t border-slate-700/70 pt-3 text-xs font-mono text-slate-300">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[#FB923C] font-medium">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{preset.elevationLabel}</span>
          </span>
          <span className="flex flex-wrap items-center gap-x-1.5 tabular-nums text-[11px] text-slate-400">
            <span className="whitespace-nowrap">{preset.azimuthLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{preset.datumLabel}</span>
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => controlsRef.current?.resetView()}
            className="inline-flex min-h-[44px] w-11 items-center justify-center rounded-folio border border-slate-600 bg-slate-800/50 text-slate-100 transition-colors hover:border-[#FB923C] hover:text-[#FB923C]"
            aria-label="Reset sudut pandang 3D"
            title="Reset sudut pandang"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          {!reducedMotion && (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-folio border border-slate-600 bg-slate-800/50 px-3 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-[#FB923C] hover:text-[#FB923C]"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Putar 3D</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Jeda 3D</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
