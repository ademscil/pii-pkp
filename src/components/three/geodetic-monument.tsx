"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play, Compass } from "lucide-react";

export type MonumentMode = "graduate" | "practitioner" | "consultant";

interface GeodeticMonumentProps {
  mode: MonumentMode;
}

const MODE_PRESETS: Record<
  MonumentMode,
  {
    tiltX: number;
    tiltZ: number;
    ringSpeed: number;
    coreScale: number;
    elevationLabel: string;
    azimuthLabel: string;
    datumLabel: string;
  }
> = {
  graduate: {
    tiltX: 0.36,
    tiltZ: 0.14,
    ringSpeed: 0.24,
    coreScale: 0.88,
    elevationLabel: "TAHAP 01 · PPI / RPL",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "24 SKS PROFESI",
  },
  practitioner: {
    tiltX: 0.52,
    tiltZ: -0.22,
    ringSpeed: 0.34,
    coreScale: 1.0,
    elevationLabel: "TAHAP 02 · IPP / IPM",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "FAIP 600–1200",
  },
  consultant: {
    tiltX: 0.68,
    tiltZ: 0.32,
    ringSpeed: 0.18,
    coreScale: 1.12,
    elevationLabel: "TAHAP 03 · IPU / STRI",
    azimuthLabel: "02°08'S 106°07'E",
    datumLabel: "FAIP ≥ 3000",
  },
};

function createSvgFallback() {
  return (
    <svg
      viewBox="0 0 360 360"
      className="h-full w-full max-w-[360px] text-[#F97316]"
      aria-hidden="true"
    >
      <circle cx="180" cy="180" r="146" fill="none" stroke="currentColor" strokeOpacity="0.24" strokeDasharray="4 6" />
      <circle cx="180" cy="180" r="120" fill="none" stroke="#CBD5E1" strokeOpacity="0.2" strokeWidth="1" />
      <polygon
        points="180,34 326,180 180,326 34,180"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <polygon
        points="180,68 292,180 180,292 68,180"
        fill="none"
        stroke="#CBD5E1"
        strokeOpacity="0.35"
        strokeWidth="1.2"
      />
      <circle cx="180" cy="180" r="54" fill="#0F172A" stroke="#F97316" strokeWidth="2" />
      <circle cx="180" cy="180" r="14" fill="#F97316" fillOpacity="0.9" />
    </svg>
  );
}

export function GeodeticMonument({ mode }: GeodeticMonumentProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<MonumentMode>(mode);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const preset = MODE_PRESETS[mode];

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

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
    const container = containerRef.current;
    if (!container) return;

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const width = Math.max(container.clientWidth, 240);
    const height = Math.max(container.clientHeight, 240);
    renderer.setSize(width, height);
    renderer.domElement.className = "pointer-events-none block h-full w-full";
    renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.6);

    // Architectural cool-neutral studio lighting
    const ambient = new THREE.AmbientLight(0xf1f5f9, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const orangeRim = new THREE.PointLight(0xf97316, 2.8, 18);
    orangeRim.position.set(-4.5, 2.2, 4.0);
    scene.add(orangeRim);

    const slateBack = new THREE.DirectionalLight(0x94a3b8, 1.15);
    slateBack.position.set(-3, -4, -5);
    scene.add(slateBack);

    const root = new THREE.Group();
    scene.add(root);

    // Dispose trackers
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // 1. Central matte granite/carbon sphere (echoes the solid black circle in the official PII emblem)
    const coreGeo = trackGeo(new THREE.SphereGeometry(0.95, 48, 48));
    const coreMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        roughness: 0.42,
        metalness: 0.62,
      })
    );
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    root.add(coreMesh);

    // Subtle inscribed safety-orange equatorial band
    const bandGeo = trackGeo(new THREE.TorusGeometry(0.985, 0.028, 12, 72));
    const bandMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf97316,
        roughness: 0.28,
        metalness: 0.85,
        emissive: 0x7c2d12,
        emissiveIntensity: 0.35,
      })
    );
    const bandMesh = new THREE.Mesh(bandGeo, bandMat);
    bandMesh.rotation.x = Math.PI / 2;
    coreMesh.add(bandMesh);

    // 2. Primary PII Rhombus Frame (rotated 45-deg square surrounding the core)
    const outerDiamondGroup = new THREE.Group();
    const outerSquarePoints = [
      new THREE.Vector3(0, 2.05, 0),
      new THREE.Vector3(2.05, 0, 0),
      new THREE.Vector3(0, -2.05, 0),
      new THREE.Vector3(-2.05, 0, 0),
      new THREE.Vector3(0, 2.05, 0),
    ];
    const outerLineGeo = trackGeo(new THREE.BufferGeometry().setFromPoints(outerSquarePoints));
    const outerLineMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.95 })
    );
    outerDiamondGroup.add(new THREE.Line(outerLineGeo, outerLineMat));

    // Machined bevel edges around the rhombus using 4 slender bars
    const barLength = Math.sqrt(2) * 2.05;
    const barGeo = trackGeo(new THREE.BoxGeometry(barLength, 0.075, 0.075));
    const barMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xea580c,
        roughness: 0.3,
        metalness: 0.82,
      })
    );
    const offsets: Array<[number, number, number]> = [
      [1.025, 1.025, -Math.PI / 4],
      [1.025, -1.025, Math.PI / 4],
      [-1.025, -1.025, -Math.PI / 4],
      [-1.025, 1.025, Math.PI / 4],
    ];
    offsets.forEach(([x, y, rz]) => {
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.set(x, y, 0);
      bar.rotation.z = rz;
      outerDiamondGroup.add(bar);
    });

    // Corner surveyor pins
    const pinGeo = trackGeo(new THREE.OctahedronGeometry(0.11, 0));
    const pinMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.25,
        metalness: 0.72,
      })
    );
    [
      [0, 2.05, 0],
      [2.05, 0, 0],
      [0, -2.05, 0],
      [-2.05, 0, 0],
    ].forEach(([x, y, z]) => {
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.set(x, y, z);
      outerDiamondGroup.add(pin);
    });
    root.add(outerDiamondGroup);

    // 3. Secondary chalk azimuth ring with degree tick marks
    const azimuthGroup = new THREE.Group();
    const ringGeo = trackGeo(new THREE.TorusGeometry(1.56, 0.014, 8, 96));
    const ringMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.38,
        metalness: 0.55,
      })
    );
    azimuthGroup.add(new THREE.Mesh(ringGeo, ringMat));

    const tickGeo = trackGeo(new THREE.BoxGeometry(0.015, 0.12, 0.015));
    const tickMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xcbd5e1, transparent: true, opacity: 0.72 })
    );
    const tickMajorMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xf97316 })
    );
    const tickCount = 36;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 9 === 0;
      const tick = new THREE.Mesh(tickGeo, isMajor ? tickMajorMat : tickMat);
      const r = isMajor ? 1.66 : 1.62;
      tick.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      tick.rotation.z = angle - Math.PI / 2;
      if (isMajor) tick.scale.set(1.8, 1.5, 1.4);
      azimuthGroup.add(tick);
    }
    root.add(azimuthGroup);

    // 4. Inner fine wireframe octahedron cage
    const cageGeo = trackGeo(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.32, 0)));
    const cageMat = trackMat(
      new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.3 })
    );
    const cageMesh = new THREE.LineSegments(cageGeo, cageMat);
    root.add(cageMesh);

    // 5. Topographic drainage contour plane beneath monument (Pangkalpinang zero run-off motif)
    const planeGeo = trackGeo(new THREE.PlaneGeometry(11, 11, 22, 22));
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const dist = Math.sqrt(x * x + y * y);
      const elevation = Math.sin(x * 0.7) * Math.cos(y * 0.7) * 0.22 - dist * 0.04;
      pos.setZ(i, elevation);
    }
    planeGeo.computeVertexNormals();
    const gridWireMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x64748b,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      })
    );
    const topoMesh = new THREE.Mesh(planeGeo, gridWireMat);
    topoMesh.rotation.x = -Math.PI / 2.15;
    topoMesh.position.y = -2.35;
    scene.add(topoMesh);

    // Pointer tilt state (kept strictly inside refs/locals, never React state!)
    let targetPtrX = 0;
    let targetPtrY = 0;
    let currentPtrX = 0;
    let currentPtrY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPtrX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPtrY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerLeave = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const w = Math.max(container.clientWidth, 240);
      const h = Math.max(container.clientHeight, 240);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    // Initial render
    let curTiltX = MODE_PRESETS[modeRef.current].tiltX;
    let curTiltZ = MODE_PRESETS[modeRef.current].tiltZ;
    let curScale = MODE_PRESETS[modeRef.current].coreScale;
    outerDiamondGroup.rotation.set(0.18, -0.26, 0);
    azimuthGroup.rotation.set(curTiltX, 0.25, curTiltZ);
    renderer.render(scene, camera);

    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (document.hidden || pausedRef.current || mqReduced.matches) {
        return;
      }

      elapsed += dt;
      const cfg = MODE_PRESETS[modeRef.current];

      currentPtrX += (targetPtrX - currentPtrX) * 0.06;
      currentPtrY += (targetPtrY - currentPtrY) * 0.06;

      curTiltX += (cfg.tiltX - curTiltX) * 0.04;
      curTiltZ += (cfg.tiltZ - curTiltZ) * 0.04;
      curScale += (cfg.coreScale - curScale) * 0.05;

      root.rotation.y = currentPtrX * 0.22 + Math.sin(elapsed * 0.35) * 0.14;
      root.rotation.x = currentPtrY * 0.14;
      root.position.y = Math.sin(elapsed * 0.85) * 0.08;

      outerDiamondGroup.rotation.y = elapsed * (cfg.ringSpeed * 0.65);
      outerDiamondGroup.rotation.x = Math.sin(elapsed * 0.42) * 0.12;

      azimuthGroup.rotation.x = curTiltX + elapsed * 0.09;
      azimuthGroup.rotation.z = curTiltZ - elapsed * cfg.ringSpeed;

      cageMesh.rotation.y = -elapsed * 0.22;
      cageMesh.rotation.x = elapsed * 0.14;

      coreMesh.scale.setScalar(curScale);
      coreMesh.rotation.y = elapsed * 0.3;

      topoMesh.rotation.z = elapsed * 0.03;

      renderer?.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div className="relative flex aspect-square w-full max-w-[440px] flex-col items-center justify-center mx-auto">
      {/* Subtle architectural reticle frame */}
      <div
        className="pointer-events-none absolute inset-4 rounded-full border border-dashed border-white/15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-10 rounded-full border border-white/10"
        aria-hidden="true"
      />

      {/* WebGL Canvas Container or Clean SVG Fallback */}
      <div
        ref={containerRef}
        className="relative flex h-full w-full items-center justify-center"
      >
        {webglFailed && createSvgFallback()}
      </div>

      {/* Geodetic HUD Metadata Footer */}
      <div className="mt-2 flex w-full items-center justify-between gap-3 border-t border-slate-700/60 pt-3 text-xs font-mono text-slate-300">
        <div className="flex flex-col gap-0.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[#FB923C] font-medium">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{preset.elevationLabel}</span>
          </span>
          <span className="tabular-nums text-[11px] text-slate-400">
            {preset.azimuthLabel} · {preset.datumLabel}
          </span>
        </div>

        {!webglFailed && !reducedMotion && (
          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-folio border border-slate-600 bg-slate-800/50 px-3 py-2 text-xs font-medium text-slate-100 transition-colors hover:border-[#FB923C] hover:text-[#FB923C]"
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
  );
}
