---
name: PII Pangkalpinang — Swiss Industrial Slate & Safety Orange
description: Sistem desain bersumber dari database ui-ux-pro-max-skill (Construction/Architecture + Government/Public Service, style minimalism-and-swiss-style) yang menyelaraskan Slate modern dengan oranye resmi lambang Persatuan Insinyur Indonesia.
source: "nextlevelbuilder/ui-ux-pro-max-skill (colors.csv + styles.csv)"
colors:
  slate-900: "#0F172A"
  slate-700: "#334155"
  slate-600: "#475569"
  slate-200: "#E2E8F0"
  slate-50: "#F8FAFC"
  dark-canvas: "#09090B"
  dark-stage: "#0B1120"
  accent-light: "#C2410C"
  accent-fill-dark: "#F97316"
  accent-text-dark: "#FB923C"
typography:
  display:
    fontFamily: "Space Grotesk, system-ui, sans-serif"
    fontSize: "clamp(2.15rem, 4.4vw, 4.15rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.032em"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontFeatureSettings: "'tnum' on"
---

# Design System — Sourced from `ui-ux-pro-max-skill`

## Color Palette Strategy
Dipilih langsung dari kurasi **`ui-ux-pro-max-skill`** (`colors.csv`: *Construction/Architecture* + *Government/Public Service*, serta gaya `minimalism-and-swiss-style`):
- **Light Mode:** Latar putih arsitektural bersih (`#FFFFFF` / `#F8FAFC`), tipografi Slate kontras tinggi (`#0F172A` / `#334155`), garis hairline `#E2E8F0`, dan aksen tunggal **Safety Orange** (`#C2410C` dengan teks putih ≥ 5.18:1) yang serasi langsung dengan lambang resmi `public/logo-pii-black.png`.
- **Dark Mode:** Permukaan grafit netral (`#09090B` / `#111318`) + panggung hero midnight-slate (`#0B1120`), tanpa rona cokelat keruh, dipadu teks `#F8FAFC` / `#CBD5E1` dan aksen `#F97316` / `#FB923C`.
- **Forced Colors Mode:** Pemetaan kata kunci sistem Windows via `@media (forced-colors: active)`.

## Interactive Architecture
- **Geodetic Triangulation Monument (Three.js)** terkalibrasi oleh jalur profesi (`PPI / RPL`, `IPP / IPM`, `IPU / STRI`) dengan tombol `Jeda 3D / Putar 3D`, DPR ≤ 2, pause saat `document.hidden`, dan fallback SVG.
- **FAIP Benchmark Chart (Recharts)** terhubung ke tab & simulasi mandiri kelayakan IPP/IPM/IPU.
- **Document Preview Modal (`<dialog>`)**, **Copy-to-Clipboard** (`aria-live="polite"`), **Struktur Directory** dengan pencarian & filter, serta **Swipeable Mobile Drawer (`<dialog>`)**.
