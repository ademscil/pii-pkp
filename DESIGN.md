---
name: PII Pangkalpinang — Civic Royal Navy & Trust Gold + Full CMS
description: Sistem desain baru bersumber dari ui-ux-pro-max-skill (colors.csv: Legal Services / Civic Authority #1E3A8A + #B45309, typography: Outfit + Work Sans + IBM Plex Mono) dengan permukaan membulat modern dan arsitektur Full CMS 100% (Turso/libSQL + S3/R2 + RBAC).
source: "nextlevelbuilder/ui-ux-pro-max-skill"
colors:
  primary-light: "#1E3A8A"
  primary-dark: "#60A5FA"
  primary-fill-dark: "#2563EB"
  warm-light: "#B45309"
  warm-dark: "#FBBF24"
  stage-navy: "#0C1F3D"
  canvas-light: "#F7F9FC"
  canvas-dark: "#0A1120"
  surface-light: "#FFFFFF"
  surface-dark: "#101B30"
typography:
  display:
    fontFamily: "Outfit, system-ui, sans-serif"
  body:
    fontFamily: "Work Sans, system-ui, sans-serif"
  mono:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
rounded:
  folio: "12px"
  plate: "20px"
  pill: "9999px"
---

# Civic Monograph Design System & Full CMS Architecture

## Visual System (`ui-ux-pro-max-skill`)
- **Palette:** Authority Royal Navy (`#1E3A8A`) + Trust Gold/Amber (`#B45309` / `#F59E0B`) + Luminous Pearl (`#F7F9FC` / `#FFFFFF`) — di Dark Mode menjadi Sapphire Midnight (`#0A1120` / `#101B30`) + Sky Blue (`#60A5FA`).
- **Typography:** `Outfit` (Display), `Work Sans` (Body), `IBM Plex Mono` (`tabular-nums`).
- **Hero Centerpiece:** Karakter `public/images/engineer-pangkalpinang.png` (`1024×1536`, alpha transparan) di atas panggung Three.js plinth kompas & halo telemetri + parallax/transisi GSAP.

## Full 100% CMS Architecture
- **Database:** `@libsql/client` + `drizzle-orm` (Cloud Turso/libSQL gratis, fallback otomatis ke SQLite lokal `data/pii-cms.db`).
- **Storage:** `@aws-sdk/client-s3` (Cloudflare R2 / MinIO / S3-compatible open-source, fallback otomatis ke `public/uploads/`).
- **Auth & RBAC:** `scrypt` per-user salted hashing + `timingSafeEqual` + DB-backed SHA-256 session cookie `HttpOnly`/`SameSite=Lax`. Role `SUPERADMIN` & `EDITOR`.
- **12 Modul Konten Editable:** `site`, `navigation`, `hero`, `services`, `programs`, `about`, `news`, `benefits`, `agenda`, `partners`, `documents`, `pages_meta`.
