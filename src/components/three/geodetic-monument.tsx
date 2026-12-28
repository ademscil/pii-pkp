"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import gsap from "gsap";
import { Pause, Play, Compass, RotateCcw } from "lucide-react";

export type MonumentMode = "graduate" | "practitioner" | "consultant";

interface GeodeticMonumentProps {
  mode: MonumentMode;
}

const MODE_PRESETS: Record<
  MonumentMode,
  {
    bodyYaw: number;
    tabletLift: number;
    haloTiltX: number;
    haloScale: number;
    helmetColor: number;
    stripeColor: number;
    camZ: number;
    elevationLabel: string;
    azimuthLabel: string;
    datumLabel: string;
  }
> = {
  graduate: {
    bodyYaw: -0.22,
    tabletLift: 0.0,
    haloTiltX: 0.35,
    haloScale: 0.86,
    helmetColor: 0xf8fafc,
    stripeColor: 0xfb923c,
    camZ: 8.9,
    elevationLabel: "TAHAP 01 · PPI / RPL",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "24 SKS PROFESI",
  },
  practitioner: {
    bodyYaw: 0.08,
    tabletLift: 0.08,
    haloTiltX: 0.55,
    haloScale: 1.0,
    helmetColor: 0xf8fafc,
    stripeColor: 0xf97316,
    camZ: 8.5,
    elevationLabel: "TAHAP 02 · IPP / IPM",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "FAIP 600–1200",
  },
  consultant: {
    bodyYaw: 0.24,
    tabletLift: 0.14,
    haloTiltX: 0.72,
    haloScale: 1.12,
    helmetColor: 0xf97316,
    stripeColor: 0xf8fafc,
    camZ: 8.3,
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
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.SRGBColorSpace;
    return fallback;
  }

  const c = size / 2;
  const grad = ctx.createRadialGradient(c, c, 30, c, c, c);
  grad.addColorStop(0, "#1e293b");
  grad.addColorStop(0.58, "#0f172a");
  grad.addColorStop(0.92, "#111827");
  grad.addColorStop(1, "#0b1120");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(c, c, c - 4, 0, Math.PI * 2);
  ctx.fill();

  const rings = [140, 250, 360, 442, 480];
  rings.forEach((r, idx) => {
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.strokeStyle =
      idx === 3 ? "rgba(249, 115, 22, 0.55)" : "rgba(148, 163, 184, 0.22)";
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
      c + Math.cos(rad) * (isCard ? 426 : isMajor ? 446 : 460),
      c + Math.sin(rad) * (isCard ? 426 : isMajor ? 446 : 460)
    );
    ctx.lineTo(c + Math.cos(rad) * 478, c + Math.sin(rad) * 478);
    ctx.strokeStyle = isCard
      ? "#f97316"
      : isMajor
        ? "rgba(226,232,240,0.7)"
        : "rgba(148,163,184,0.32)";
    ctx.lineWidth = isCard ? 4 : isMajor ? 2.5 : 1.5;
    ctx.stroke();
  }

  ctx.font = "600 26px ui-monospace, SFMono-Regular, Menlo, monospace";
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

function createBlueprintScreenTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 384;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, w, h);

    // Drafting grid
    ctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Technical structure wireframe
    ctx.strokeStyle = "#f97316";
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 68, 220, 176);
    ctx.strokeRect(92, 104, 148, 104);

    // Dimension arcs & cross lines
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(384, 152, 68, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(316, 152);
    ctx.lineTo(452, 152);
    ctx.moveTo(384, 84);
    ctx.lineTo(384, 220);
    ctx.stroke();

    // Bottom readout bars
    ctx.fillStyle = "#f97316";
    ctx.fillRect(56, 286, 140, 10);
    ctx.fillStyle = "rgba(226,232,240,0.65)";
    ctx.fillRect(56, 308, 260, 7);
    ctx.fillRect(56, 326, 190, 7);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(344, 286, 112, 10);
    ctx.fillStyle = "rgba(226,232,240,0.45)";
    ctx.fillRect(344, 308, 86, 7);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 256);
    grad.addColorStop(0, "rgba(249, 115, 22, 0.2)");
    grad.addColorStop(0.42, "rgba(15, 23, 42, 0.5)");
    grad.addColorStop(1, "rgba(11, 17, 32, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function EngineerSvgFallback() {
  return (
    <svg viewBox="0 0 360 400" className="h-full w-full max-w-[360px]" aria-hidden="true">
      <ellipse cx="180" cy="346" rx="120" ry="26" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
      <ellipse cx="180" cy="172" rx="126" ry="126" fill="none" stroke="#F97316" strokeOpacity="0.4" strokeDasharray="8 10" />
      {/* Torso */}
      <rect x="118" y="198" width="124" height="122" rx="28" fill="#1E293B" stroke="#475569" strokeWidth="2" />
      <rect x="118" y="256" width="124" height="12" fill="#CBD5E1" />
      <rect x="118" y="280" width="124" height="12" fill="#CBD5E1" />
      <rect x="174" y="198" width="12" height="122" fill="#F97316" />
      {/* Head */}
      <circle cx="180" cy="140" r="46" fill="#D9A37C" />
      <rect x="144" y="130" width="32" height="18" rx="6" fill="#0F172A" fillOpacity="0.6" stroke="#F8FAFC" strokeWidth="2" />
      <rect x="184" y="130" width="32" height="18" rx="6" fill="#0F172A" fillOpacity="0.6" stroke="#F8FAFC" strokeWidth="2" />
      {/* Hard hat */}
      <path d="M126 122 C126 78, 234 78, 234 122 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="114" y="118" width="132" height="12" rx="6" fill="#F8FAFC" />
      <rect x="172" y="84" width="16" height="36" rx="4" fill="#F97316" />
    </svg>
  );
}

export function GeodeticMonument({ mode }: GeodeticMonumentProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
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
    const wrap = canvasWrapRef.current;
    const host = hostRef.current;
    if (!wrap || !host) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const w0 = Math.max(wrap.clientWidth, 260);
    const h0 = Math.max(wrap.clientHeight, 260);
    renderer.setSize(w0, h0);
    renderer.domElement.className = "block h-full w-full touch-none";
    renderer.domElement.setAttribute("aria-hidden", "true");
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio IBL environment for authentic vinyl/anodized-metal/glass shading
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.78;

    const camera = new THREE.PerspectiveCamera(34, w0 / h0, 0.1, 100);
    camera.position.set(0, 1.35, MODE_PRESETS[modeRef.current].camZ);
    camera.lookAt(0, 0.15, 0);

    // Three-point architectural portrait lighting
    const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x0f172a, 0.85);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 7, 8);
    scene.add(keyLight);

    const orangeRim = new THREE.PointLight(0xf97316, 4.5, 18);
    orangeRim.position.set(-4.5, 2.5, 2.5);
    scene.add(orangeRim);

    const coolRim = new THREE.DirectionalLight(0x93c5fd, 1.5);
    coolRim.position.set(4.5, 3.0, -5.5);
    scene.add(coolRim);

    // Resource trackers for clean disposal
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

    // Calibrated PBR character & hardware materials
    const matSkin = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd9a17b,
        roughness: 0.48,
        metalness: 0.02,
      })
    );
    const matHair = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x18181b,
        roughness: 0.65,
        metalness: 0.05,
      })
    );
    const matHelmet = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: MODE_PRESETS[modeRef.current].helmetColor,
        roughness: 0.2,
        metalness: 0.08,
        clearcoat: 0.75,
        clearcoatRoughness: 0.16,
      })
    );
    const matOrangeAccent = trackMat(
      new THREE.MeshStandardMaterial({
        color: MODE_PRESETS[modeRef.current].stripeColor,
        roughness: 0.26,
        metalness: 0.35,
        emissive: 0x9a3412,
        emissiveIntensity: 0.25,
      })
    );
    const matJacket = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.56,
        metalness: 0.12,
      })
    );
    const matShirt = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.68,
        metalness: 0.02,
      })
    );
    const matReflective = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.18,
        metalness: 0.9,
      })
    );
    const matPants = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.68,
        metalness: 0.08,
      })
    );
    const matBoots = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.42,
        metalness: 0.22,
      })
    );
    const matDarkMetal = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.28,
        metalness: 0.86,
      })
    );
    const matGlassLens = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.45,
        roughness: 0.06,
        metalness: 0.1,
        reflectivity: 1.0,
      })
    );

    const worldGroup = new THREE.Group();
    worldGroup.position.y = -0.1;
    scene.add(worldGroup);

    // ------------------------------------------------------------------
    // 1. Machined Survey Compass Plinth (Full framing with zero clipping)
    // ------------------------------------------------------------------
    const plinthGroup = new THREE.Group();
    plinthGroup.position.y = -1.78;
    worldGroup.add(plinthGroup);

    const shadowTex = trackTex(createSoftShadowTexture());
    const shadowDisc = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(4.8, 4.8)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
        })
      )
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -0.17;
    plinthGroup.add(shadowDisc);

    const latheProfile = [
      new THREE.Vector2(0.01, -0.16),
      new THREE.Vector2(1.62, -0.16),
      new THREE.Vector2(1.66, -0.12),
      new THREE.Vector2(1.66, -0.02),
      new THREE.Vector2(1.56, 0.05),
      new THREE.Vector2(1.4, 0.05),
      new THREE.Vector2(1.36, 0.09),
      new THREE.Vector2(0.01, 0.09),
    ];
    const plinthMesh = new THREE.Mesh(
      trackGeo(new THREE.LatheGeometry(latheProfile, 72)),
      matDarkMetal
    );
    plinthGroup.add(plinthMesh);

    const collarMesh = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.58, 0.024, 14, 72)),
      matReflective
    );
    collarMesh.rotation.x = Math.PI / 2;
    collarMesh.position.y = 0.045;
    plinthGroup.add(collarMesh);

    const dialTex = trackTex(createCompassDialTexture());
    const dialMesh = new THREE.Mesh(
      trackGeo(new THREE.CircleGeometry(1.34, 72)),
      trackMat(new THREE.MeshBasicMaterial({ map: dialTex, transparent: true }))
    );
    dialMesh.rotation.x = -Math.PI / 2;
    dialMesh.position.y = 0.096;
    plinthGroup.add(dialMesh);

    // ------------------------------------------------------------------
    // 2. Sculpted 3D Designer-Toy Indonesian Engineer Character
    // ------------------------------------------------------------------
    const engineerGroup = new THREE.Group();
    engineerGroup.position.y = -1.68;
    worldGroup.add(engineerGroup);

    // Safety Boots
    const bootGeo = trackGeo(new RoundedBoxGeometry(0.32, 0.2, 0.48, 3, 0.08));
    [-0.24, 0.24].forEach((bx) => {
      const boot = new THREE.Mesh(bootGeo, matBoots);
      boot.position.set(bx, 0.1, 0.07);
      engineerGroup.add(boot);
      // Orange steel-toe bumper cap
      const cap = new THREE.Mesh(
        trackGeo(new RoundedBoxGeometry(0.28, 0.1, 0.14, 2, 0.04)),
        matOrangeAccent
      );
      cap.position.set(bx, 0.08, 0.26);
      engineerGroup.add(cap);
    });

    // Legs (Tailored engineering trousers)
    const legGeo = trackGeo(new THREE.CapsuleGeometry(0.145, 0.72, 12, 24));
    [-0.24, 0.24].forEach((lx) => {
      const leg = new THREE.Mesh(legGeo, matPants);
      leg.position.set(lx, 0.62, 0);
      engineerGroup.add(leg);
    });

    // Upper Body Group (breathing animation target)
    const torsoGroup = new THREE.Group();
    torsoGroup.position.y = 1.05;
    engineerGroup.add(torsoGroup);

    // Sculpted waist belt + buckle
    const beltMesh = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.86, 0.11, 0.52, 3, 0.05)),
      matDarkMetal
    );
    beltMesh.position.y = 0.04;
    torsoGroup.add(beltMesh);

    const buckleMesh = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.18, 0.1, 0.06, 2, 0.02)),
      matOrangeAccent
    );
    buckleMesh.position.set(0, 0.04, 0.26);
    torsoGroup.add(buckleMesh);

    // Main Field Jacket / Vest
    const torsoMesh = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.96, 1.06, 0.58, 4, 0.2)),
      matJacket
    );
    torsoMesh.position.y = 0.56;
    torsoGroup.add(torsoMesh);

    // High-visibility safety vest orange center placket + flush reflective bands
    const stripeVertGeo = trackGeo(new RoundedBoxGeometry(0.065, 0.72, 0.03, 2, 0.015));
    [-0.19, 0.19].forEach((sx) => {
      const s = new THREE.Mesh(stripeVertGeo, matReflective);
      s.position.set(sx, 0.56, 0.278);
      torsoGroup.add(s);
    });

    const zipperBand = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.055, 0.76, 0.032, 2, 0.015)),
      matOrangeAccent
    );
    zipperBand.position.set(0, 0.56, 0.28);
    torsoGroup.add(zipperBand);

    // Flush horizontal reflective belt across waist-chest
    const chestBand = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.955, 0.072, 0.578, 2, 0.03)),
      matReflective
    );
    chestBand.position.y = 0.34;
    torsoGroup.add(chestBand);

    // Inner collared shirt neckline
    const collarInner = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.24, 0.27, 0.16, 24)),
      matShirt
    );
    collarInner.position.set(0, 1.09, 0.01);
    torsoGroup.add(collarInner);

    // Orange chest pocket ID card badge
    const badge = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.16, 0.21, 0.03, 2, 0.02)),
      matShirt
    );
    badge.position.set(0.28, 0.74, 0.305);
    torsoGroup.add(badge);
    const badgeBar = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.16, 0.045, 0.035, 1, 0.01)),
      matOrangeAccent
    );
    badgeBar.position.set(0.28, 0.815, 0.308);
    torsoGroup.add(badgeBar);

    // Left Arm — holding glowing Holographic Blueprint Tablet
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.56, 0.92, 0.02);
    leftArmGroup.rotation.set(-0.62, 0.18, 0.2);
    torsoGroup.add(leftArmGroup);

    const upperArmGeo = trackGeo(new THREE.CapsuleGeometry(0.125, 0.54, 12, 20));
    const leftSleeve = new THREE.Mesh(upperArmGeo, matJacket);
    leftSleeve.position.y = -0.3;
    leftArmGroup.add(leftSleeve);

    const leftHand = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.115, 24, 24)),
      matSkin
    );
    leftHand.position.set(0, -0.66, 0.03);
    leftArmGroup.add(leftHand);

    // Holographic CAD Tablet held cleanly by left arm
    const tabletGroup = new THREE.Group();
    tabletGroup.position.set(0.2, -0.58, 0.36);
    tabletGroup.rotation.set(-0.42, 0.35, -0.06);
    leftArmGroup.add(tabletGroup);

    const tabletBody = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.76, 0.56, 0.045, 3, 0.025)),
      matDarkMetal
    );
    tabletGroup.add(tabletBody);

    const screenTex = trackTex(createBlueprintScreenTexture());
    const tabletScreen = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(0.68, 0.48)),
      trackMat(
        new THREE.MeshBasicMaterial({
          map: screenTex,
        })
      )
    );
    tabletScreen.position.z = 0.026;
    tabletGroup.add(tabletScreen);

    // Right Arm — holding rolled blueprint cylinder tube
    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.56, 0.92, 0.02);
    rightArmGroup.rotation.set(-0.18, -0.1, -0.22);
    torsoGroup.add(rightArmGroup);

    const rightSleeve = new THREE.Mesh(upperArmGeo, matJacket);
    rightSleeve.position.y = -0.3;
    rightArmGroup.add(rightSleeve);

    const rightHand = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.115, 24, 24)),
      matSkin
    );
    rightHand.position.set(0, -0.66, 0.02);
    rightArmGroup.add(rightHand);

    // Rolled engineering blueprint tube gripped cleanly in right hand
    const tubeGroup = new THREE.Group();
    tubeGroup.position.set(0.11, -0.64, 0.08);
    tubeGroup.rotation.set(0.72, 0.12, 0.26);
    rightArmGroup.add(tubeGroup);

    const tubePaper = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.064, 0.064, 0.92, 24)),
      matShirt
    );
    tubeGroup.add(tubePaper);
    const tubeBand = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.11, 24)),
      matOrangeAccent
    );
    tubeGroup.add(tubeBand);

    // ------------------------------------------------------------------
    // 3. Head, Glasses & Iconic Safety Hard Hat (Tracks cursor!)
    // ------------------------------------------------------------------
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.54, 0.02);
    torsoGroup.add(headGroup);

    const neckMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.145, 0.165, 0.24, 20)),
      matSkin
    );
    neckMesh.position.y = -0.32;
    headGroup.add(neckMesh);

    // Sculpted slightly rounded head
    const headMesh = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.76, 0.72, 0.68, 6, 0.3)),
      matSkin
    );
    headGroup.add(headMesh);

    // Ears
    const earGeo = trackGeo(new THREE.SphereGeometry(0.09, 16, 16));
    [-0.38, 0.38].forEach((ex) => {
      const ear = new THREE.Mesh(earGeo, matSkin);
      ear.scale.set(0.55, 1, 0.8);
      ear.position.set(ex, -0.02, -0.02);
      headGroup.add(ear);
    });

    // Neat hair band underneath hard hat brim
    const hairBack = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.78, 0.32, 0.42, 4, 0.14)),
      matHair
    );
    hairBack.position.set(0, 0.05, -0.16);
    headGroup.add(hairBack);

    // Friendly minimal eyes + subtle brow + smile
    const eyeGeo = trackGeo(new THREE.SphereGeometry(0.048, 16, 16));
    [-0.145, 0.145].forEach((ex) => {
      const eye = new THREE.Mesh(eyeGeo, matHair);
      eye.position.set(ex, 0.01, 0.33);
      headGroup.add(eye);
    });

    const smileGeo = trackGeo(new THREE.TorusGeometry(0.085, 0.014, 10, 24, Math.PI));
    const smile = new THREE.Mesh(
      smileGeo,
      trackMat(new THREE.MeshBasicMaterial({ color: 0x6b3e26 }))
    );
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.125, 0.332);
    headGroup.add(smile);

    // Precision architectural safety glasses
    const frameGeo = trackGeo(new RoundedBoxGeometry(0.26, 0.17, 0.04, 2, 0.04));
    [-0.155, 0.155].forEach((gx) => {
      const lens = new THREE.Mesh(frameGeo, matGlassLens);
      lens.position.set(gx, 0.02, 0.355);
      headGroup.add(lens);

      const rim = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.115, 0.014, 10, 32)),
        matDarkMetal
      );
      rim.scale.set(1.08, 0.72, 1);
      rim.position.set(gx, 0.02, 0.365);
      headGroup.add(rim);
    });
    const bridge = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.09, 0.022, 0.025)),
      matDarkMetal
    );
    bridge.position.set(0, 0.04, 0.365);
    headGroup.add(bridge);

    // Iconic Sculpted Engineering Safety Hard Hat (Helm Proyek)
    const helmetGroup = new THREE.Group();
    helmetGroup.position.set(0, 0.18, 0.01);
    headGroup.add(helmetGroup);

    const domeMesh = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.455, 48, 28, 0, Math.PI * 2, 0, Math.PI * 0.54)),
      matHelmet
    );
    domeMesh.scale.set(1.0, 0.94, 1.05);
    helmetGroup.add(domeMesh);

    // Center reinforcing hard hat crest ridge (anodized Safety Orange!)
    const crestMesh = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.14, 0.14, 0.76, 3, 0.05)),
      matOrangeAccent
    );
    crestMesh.position.set(0, 0.39, 0.0);
    helmetGroup.add(crestMesh);

    // Curved front brim visor
    const brimMesh = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.495, 0.52, 0.048, 48)),
      matHelmet
    );
    brimMesh.scale.set(1.0, 1, 1.12);
    brimMesh.position.set(0, -0.01, 0.04);
    helmetGroup.add(brimMesh);

    // Front orange emblem badge on helmet
    const frontBadge = new THREE.Mesh(
      trackGeo(new RoundedBoxGeometry(0.14, 0.14, 0.04, 2, 0.02)),
      matOrangeAccent
    );
    frontBadge.rotation.z = Math.PI / 4; // PII rhombus motif!
    frontBadge.position.set(0, 0.18, 0.445);
    helmetGroup.add(frontBadge);

    // ------------------------------------------------------------------
    // 4. Orbiting Blueprint Halo & Telemetry Beacons behind Engineer
    // ------------------------------------------------------------------
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 0.28, -0.45);
    worldGroup.add(haloGroup);

    const haloRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.92, 0.02, 16, 120)),
      trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x64748b,
          metalness: 0.7,
          roughness: 0.3,
          transparent: true,
          opacity: 0.55,
        })
      )
    );
    haloGroup.add(haloRing);

    const haloAccentArc = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.92, 0.036, 16, 80, Math.PI * 0.55)),
      matOrangeAccent
    );
    haloGroup.add(haloAccentArc);

    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.085, 0));
    [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((a) => {
      const node = new THREE.Mesh(nodeGeo, matOrangeAccent);
      node.position.set(Math.cos(a) * 1.92, Math.sin(a) * 1.92, 0);
      haloGroup.add(node);
    });

    // Apply initial pose
    const applyImmediate = (m: MonumentMode) => {
      const cfg = MODE_PRESETS[m];
      engineerGroup.rotation.y = cfg.bodyYaw;
      tabletGroup.position.y = -0.58 + cfg.tabletLift;
      haloGroup.rotation.x = cfg.haloTiltX;
      haloGroup.scale.setScalar(cfg.haloScale);
      matHelmet.color.setHex(cfg.helmetColor);
      matOrangeAccent.color.setHex(cfg.stripeColor);
      camera.position.z = cfg.camZ;
    };
    applyImmediate(modeRef.current);

    // GSAP-powered smooth character & halo transition on pathway switch
    const applyMode = (m: MonumentMode, immediate = false) => {
      const cfg = MODE_PRESETS[m];
      if (immediate) {
        applyImmediate(m);
        renderer?.render(scene, camera);
        return;
      }

      gsap.to(engineerGroup.rotation, {
        y: cfg.bodyYaw,
        duration: 0.9,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(tabletGroup.position, {
        y: -0.58 + cfg.tabletLift,
        duration: 0.75,
        ease: "power2.out",
        overwrite: "auto",
      });
      gsap.to(haloGroup.rotation, {
        x: cfg.haloTiltX,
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
      gsap.to(camera.position, {
        z: cfg.camZ,
        duration: 0.9,
        ease: "power2.out",
        overwrite: "auto",
      });
      const targetHelmet = new THREE.Color(cfg.helmetColor);
      const targetStripe = new THREE.Color(cfg.stripeColor);
      gsap.to(matHelmet.color, {
        r: targetHelmet.r,
        g: targetHelmet.g,
        b: targetHelmet.b,
        duration: 0.55,
      });
      gsap.to(matOrangeAccent.color, {
        r: targetStripe.r,
        g: targetStripe.g,
        b: targetStripe.b,
        duration: 0.55,
      });
    };

    // Interactive pointer drag & gentle head look-at tracking
    let isDragging = false;
    let prevX = 0;
    let targetYaw = 0.0;
    let curYaw = 0.0;
    let lookX = 0;
    let lookY = 0;
    let curLookX = 0;
    let curLookY = 0;

    const resetView = () => {
      targetYaw = 0;
      if (pausedRef.current || reducedMotion) {
        curYaw = 0;
        worldGroup.rotation.y = 0;
        renderer?.render(scene, camera);
      }
    };

    controlsRef.current = { applyMode, resetView };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      wrap.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        targetYaw = Math.max(-1.4, Math.min(1.4, targetYaw + dx * 0.01));
      } else {
        const rect = wrap.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          lookX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.42;
          lookY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.2;
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      wrap.releasePointerCapture?.(e.pointerId);
    };

    const onPointerLeave = () => {
      lookX = 0;
      lookY = 0;
    };

    wrap.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    wrap.addEventListener("pointerleave", onPointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (!renderer || !wrap) return;
      const w = Math.max(wrap.clientWidth, 240);
      const h = Math.max(wrap.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(wrap);

    // Efficient background processing (contentvisibilityautostatechange + IO fallback)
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

    // GSAP unfolding entrance timeline
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let introTl: gsap.core.Timeline | null = null;
    if (!mqReduced.matches) {
      introTl = gsap.timeline({ defaults: { ease: "expo.out" } });
      introTl
        .from(plinthGroup.scale, { x: 0.65, y: 0.4, z: 0.65, duration: 0.9 })
        .from(engineerGroup.scale, { x: 0.72, y: 0.72, z: 0.72, duration: 1.0 }, "-=0.72")
        .from(haloGroup.scale, { x: 0.4, y: 0.4, z: 0.4, duration: 1.1 }, "-=0.8");
    }

    renderer.render(scene, camera);

    // Animation loop (strictly zero React state updates!)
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
      curYaw += (targetYaw - curYaw) * 0.08;
      curLookX += (lookX - curLookX) * 0.08;
      curLookY += (lookY - curLookY) * 0.08;

      worldGroup.rotation.y = curYaw + Math.sin(elapsed * 0.42) * 0.08;

      // Subtle living breathing & head look-at tracking
      torsoGroup.position.y = 1.05 + Math.sin(elapsed * 1.9) * 0.022;
      headGroup.rotation.y = curLookX + Math.sin(elapsed * 0.7) * 0.04;
      headGroup.rotation.x = curLookY + Math.cos(elapsed * 1.1) * 0.02;
      leftArmGroup.rotation.x = -0.62 + Math.sin(elapsed * 1.4) * 0.03;

      // Orbiting telemetry halo
      haloGroup.rotation.z = elapsed * 0.18;

      renderer?.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      introTl?.kill();
      gsap.killTweensOf([
        engineerGroup.rotation,
        tabletGroup.position,
        haloGroup.rotation,
        haloGroup.scale,
        camera.position,
        matHelmet.color,
        matOrangeAccent.color,
      ]);
      controlsRef.current = null;
      resizeObserver.disconnect();
      ioFallback?.disconnect();
      if (supportsContentVis) {
        host.removeEventListener("contentvisibilityautostatechange", onContentVis);
      }
      wrap.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      wrap.removeEventListener("pointerleave", onPointerLeave);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      envTarget.dispose();
      roomEnv.dispose();
      pmrem.dispose();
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
        containIntrinsicSize: "auto none auto 480px",
      }}
      className="relative flex w-full max-w-[490px] flex-col items-center justify-center mx-auto"
    >
      <div
        ref={canvasWrapRef}
        className={`relative flex aspect-square w-full items-center justify-center ${
          webglFailed ? "" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        {webglFailed && <EngineerSvgFallback />}
      </div>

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
          {!webglFailed && (
            <button
              type="button"
              onClick={() => controlsRef.current?.resetView()}
              className="inline-flex min-h-[44px] w-11 items-center justify-center rounded-folio border border-slate-600 bg-slate-800/50 text-slate-100 transition-colors hover:border-[#FB923C] hover:text-[#FB923C]"
              aria-label="Reset sudut pandang 3D"
              title="Reset sudut pandang"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          {!webglFailed && !reducedMotion && (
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
