"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, GraduationCap, Briefcase, Award, FileCheck } from "lucide-react";
import type { MonumentMode } from "@/components/three/geodetic-monument";

const GeodeticMonument = dynamic(
  () =>
    import("@/components/three/geodetic-monument").then(
      (mod) => mod.GeodeticMonument
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex aspect-square w-full max-w-[440px] mx-auto items-center justify-center rounded-full border border-dashed border-white/15"
        aria-hidden="true"
      >
        <div className="h-36 w-36 rotate-45 border border-[#FB923C]/60" />
      </div>
    ),
  }
);

interface Pathway {
  id: MonumentMode;
  shortLabel: string;
  role: string;
  title: string;
  subtitle: string;
  actionText: string;
  actionHref: string;
  badge: string;
  icon: typeof GraduationCap;
}

const pathways: Pathway[] = [
  {
    id: "graduate",
    shortLabel: "PPI / RPL",
    role: "S.T. / S.Tr.T",
    title: "Program Profesi Insinyur (PPI)",
    subtitle:
      "Jalur perolehan gelar profesi resmi Insinyur (Ir.) melalui kuliah reguler atau Rekognisi Pembelajaran Lampau (RPL).",
    actionText: "Panduan PPI & RPL",
    actionHref: "https://registrasi.pii.or.id/layanan/sertifikasi",
    badge: "24 SKS",
    icon: GraduationCap,
  },
  {
    id: "practitioner",
    shortLabel: "IPP / IPM",
    role: "Praktisi ≥ 3 Thn",
    title: "Sertifikasi Insinyur Profesional",
    subtitle:
      "Penilaian kompetensi Insinyur Profesional Pratama (IPP) dan Madya (IPM) melalui portofolio FAIP resmi.",
    actionText: "Mulai Pengisian FAIP",
    actionHref: "https://simpore.pii.or.id/",
    badge: "FAIP 600–1200",
    icon: Briefcase,
  },
  {
    id: "consultant",
    shortLabel: "IPU / STRI",
    role: "Utama ≥ 15 Thn",
    title: "Insinyur Utama & Legalitas STRI",
    subtitle:
      "Otoritas hukum penandatanganan dokumen teknis negara melalui Surat Tanda Registrasi Insinyur (STRI).",
    actionText: "Verifikasi STRI",
    actionHref: "https://updmember.pii.or.id/",
    badge: "UU 11/2014",
    icon: Award,
  },
];

const metrics = [
  { count: 380, suffix: "+", label: "Insinyur Terdata Cabang" },
  { count: 14, suffix: "", label: "Badan Kejuruan Aktif" },
  { count: 100, suffix: "%", label: "Mandat UU No. 11/2014" },
  { count: 4, suffix: "", label: "Bidang Program Kerja" },
];

export function HeroSlider() {
  const [activePathway, setActivePathway] = useState<MonumentMode>("practitioner");
  const selected = pathways.find((p) => p.id === activePathway) ?? pathways[1];
  const SelectedIcon = selected.icon;

  return (
    <section
      id="beranda"
      aria-label="Beranda Utama PII Pangkalpinang"
      className="relative w-full overflow-hidden border-b border-rule-stage bg-folio-dark text-slate-50"
    >
      {/* Subtle architectural coordinate grid */}
      <div className="pointer-events-none absolute inset-0 stage-grid opacity-80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[520px] w-[520px] rounded-full bg-[#F97316]/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative container pt-12 pb-10 sm:pt-16 lg:pt-20 lg:pb-14">
        <div className="grid gap-12 lg:grid-cols-[1.18fr_0.92fr] lg:items-center">
          {/* Left: Authoritative Swiss Display Copy + Interactive Mode Switcher */}
          <div className="space-y-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-slate-700/70 pb-4 font-mono text-xs text-slate-300">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 bg-[#F97316]" aria-hidden="true" />
                <span>PERSATUAN INSINYUR INDONESIA</span>
              </span>
              <span className="hidden text-slate-600 sm:inline" aria-hidden="true">/</span>
              <span className="tabular-nums text-slate-100">CABANG PANGKALPINANG · 2024–2027</span>
            </div>

            <div className="space-y-5">
              <h1 className="text-display font-display font-bold text-slate-50">
                Registrasi, Sertifikasi, dan Praktik Insinyur di Pangkalpinang.
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Cabang resmi Persatuan Insinyur Indonesia berdasarkan UU No. 11 Tahun 2014. Melayani
                pendaftaran anggota, pendampingan sertifikasi IPP/IPM/IPU, pengurusan STRI, dan
                kegiatan PKB di Kota Pangkalpinang.
              </p>
            </div>

            {/* Action Cluster */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://updmember.pii.or.id/auth/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-folio bg-[#F97316] px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-[#FB923C]"
              >
                <span>Daftar Anggota / Perpanjang KTA</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/#layanan"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-folio border border-slate-600 bg-slate-800/40 px-6 py-3 text-sm font-medium text-slate-100 transition-colors hover:border-[#FB923C] hover:text-[#FB923C]"
              >
                <FileCheck className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
                <span>Simulasi FAIP</span>
              </Link>
            </div>

            {/* Interactive Pathway Calibrator (Directly Drives the 3D Monument!) */}
            <div className="border-t border-slate-700/70 pt-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                  Pilih Jalur Profesi
                </span>
                <span className="font-mono text-xs text-[#FB923C] tabular-nums">
                  {selected.badge}
                </span>
              </div>

              <div
                className="grid grid-cols-3 border border-slate-700"
                role="group"
                aria-label="Pilih jalur kompetensi untuk mengkalibrasi model 3D"
              >
                {pathways.map((item) => {
                  const isActive = item.id === activePathway;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePathway(item.id)}
                      aria-pressed={isActive}
                      className={`min-h-[48px] border-r last:border-r-0 border-slate-700 px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-[#F97316]/15 text-slate-50 border-b-2 border-b-[#F97316]"
                          : "bg-slate-900/40 text-slate-300 hover:bg-slate-800/60 hover:text-slate-50"
                      }`}
                    >
                      <span className="block font-display text-xs font-semibold sm:text-sm">
                        {item.shortLabel}
                      </span>
                      <span className="mt-0.5 block font-mono text-[11px] text-slate-400">
                        {item.role}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-slate-900/50 px-4 py-3.5 border border-slate-700/70">
                <div className="flex items-start gap-3">
                  <SelectedIcon
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#FB923C]"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <p className="font-display text-sm font-semibold text-slate-50">
                      {selected.title}
                    </p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {selected.subtitle}
                    </p>
                  </div>
                </div>
                <a
                  href={selected.actionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs font-semibold text-[#FB923C] underline-offset-4 hover:underline"
                >
                  <span>{selected.actionText}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Interactive 3D Geodetic Survey Monument */}
          <div className="relative">
            <GeodeticMonument mode={activePathway} />
          </div>
        </div>

        {/* Technical Datum Metrics Bar */}
        <dl className="mt-12 grid grid-cols-2 border-t border-slate-700/70 pt-7 sm:grid-cols-4 gap-y-6">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="border-l border-slate-700 pl-4 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-4"
            >
              <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {m.label}
              </dt>
              <dd
                data-count-to={m.count}
                data-count-suffix={m.suffix}
                suppressHydrationWarning
                className="mt-1 font-display text-3xl font-bold text-slate-50 tabular-nums sm:text-4xl"
              >
                {m.count}
                {m.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
