"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Droplets, Cpu, Lightbulb, Anchor } from "lucide-react";

interface StrategicInitiative {
  id: string;
  category: string;
  title: string;
  lead: string;
  focusArea: string;
  focusDetail: string;
  subFocus: string;
  disciplines: string[];
  recommendations: string[];
  docUrl: string;
  docLabel: string;
  image: string;
  icon: typeof Lightbulb;
}

const initiatives: StrategicInitiative[] = [
  {
    id: "tata-ruang-drainase",
    category: "Tata Ruang & Drainase",
    title: "Masterplan Drainase & Mitigasi Banjir Perkotaan",
    lead:
      "Pengurus Cabang PII bekerja sama dengan Pemerintah Kota Pangkalpinang dalam penataan drainase perkotaan memakai pendekatan zero run-off untuk menekan risiko genangan air.",
    focusArea: "Fokus Kerja",
    focusDetail: "Kerja Sama Pemkot Pangkalpinang",
    subFocus: "Bidang Tata Ruang & Kawasan",
    disciplines: ["Perencanaan Wilayah & Kota (PWK)", "Teknik Pengairan & Hidrologi", "Teknik Lingkungan"],
    recommendations: [
      "Penerapan metode zero run-off pada perencanaan drainase kota",
      "Penataan daerah tangkapan air dan sempadan sungai perkotaan",
      "Kajian teknis bersama pemangku kepentingan jasa konstruksi daerah",
    ],
    docUrl: "/#berita",
    docLabel: "Baca Warta Terkait",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    icon: Droplets,
  },
  {
    id: "konstruksi-arsitektur",
    category: "Arsitek & Sipil",
    title: "Standar Keandalan Bangunan Gedung & Keselamatan Konstruksi",
    lead:
      "Pengawalan standar teknis keselamatan konstruksi, pemenuhan persyaratan Persetujuan Bangunan Gedung (PBG), Sertifikat Laik Fungsi (SLF), dan penegakan kode etik keinsinyuran di wilayah Pangkalpinang.",
    focusArea: "Pengampu Bidang",
    focusDetail: "Arsitektur & Sipil",
    subFocus: "Standar K3 & Keandalan Bangunan",
    disciplines: ["Teknik Sipil Struktur", "Arsitektur", "Manajemen Konstruksi"],
    recommendations: [
      "Peningkatan kepatuhan terhadap standar keselamatan dan kesehatan kerja (K3)",
      "Pendampingan teknis penilaian keandalan bangunan gedung daerah",
      "Pemberdayaan tenaga ahli konstruksi bersertifikasi di Pangkalpinang",
    ],
    docUrl: "/tentang/struktur",
    docLabel: "Lihat Susunan Pengurus",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
    icon: Cpu,
  },
  {
    id: "sertifikasi-stri",
    category: "Sertifikasi & STRI",
    title: "Percepatan Surat Tanda Registrasi Insinyur (STRI)",
    lead:
      "Fasilitasi para sarjana teknik dan praktisi keinsinyuran di Pangkalpinang dalam memproses Formulir Aplikasi Insinyur Profesional (FAIP) guna memperoleh izin praktik resmi STRI sesuai amanat UU No. 11/2014.",
    focusArea: "Regulasi Yuridis",
    focusDetail: "UU No. 11 Tahun 2014",
    subFocus: "Mandat Registrasi Hukum",
    disciplines: ["Seluruh Badan Kejuruan PII", "Praktisi Industri & Konsultan"],
    recommendations: [
      "Asistensi pengisian SIMPoRE dan portofolio keinsinyuran FAIP",
      "Sosialisasi kewajiban hukum STRI bagi seluruh penanggung jawab teknik",
      "Koordinasi regional Korwil Sumatera III bersama Pengurus Pusat PII",
    ],
    docUrl: "https://www.pii.or.id/layanan/sertifikasi",
    docLabel: "Portal Sertifikasi PII",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    icon: Lightbulb,
  },
  {
    id: "pkb-kerjasama",
    category: "PKB & Kerjasama",
    title: "Pengembangan Keprofesian Berkelanjutan (PKB/SKPK)",
    lead:
      "Penyelenggaraan pelatihan, webinar, dan lokakarya terakreditasi melalui Sistem Informasi Jasa Konstruksi Terintegrasi (SIKI) guna memastikan pemenuhan nilai kredit SKK dan resertifikasi insinyur.",
    focusArea: "Akreditasi",
    focusDetail: "SIKI LPJK Terintegrasi",
    subFocus: "Kredit SKPK Berkelanjutan",
    disciplines: ["Pendidikan Profesi Keinsinyuran", "Kerjasama Antar Lembaga"],
    recommendations: [
      "Integrasi webinar teknis dengan perolehan kredit SKK SIKI resmi",
      "Kerja sama dengan perguruan tinggi dan dinas teknis",
      "Pembinaan calon insinyur muda melalui Program Profesi Insinyur (PPI)",
    ],
    docUrl: "/#agenda",
    docLabel: "Lihat Agenda Resmi",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
    icon: Anchor,
  },
];

export function BannerHighlight() {
  const [activeId, setActiveId] = useState<string>("tata-ruang-drainase");
  const active = initiatives.find((i) => i.id === activeId) ?? initiatives[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="inisiatif"
      aria-labelledby="inisiatif-heading"
      className="relative overflow-hidden border-b border-rule-stage bg-folio-dark py-20 text-slate-50 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 stage-grid opacity-70" aria-hidden="true" />

      <div className="relative container space-y-10" data-reveal>
        {/* Header */}
        <div className="grid gap-6 border-b border-slate-700/70 pb-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="space-y-3">
            <h2 id="inisiatif-heading" className="text-section font-display font-bold text-slate-50">
              Program Kerja Cabang 2024–2027
            </h2>
            <p className="text-base font-medium text-[#FB923C]">
              Empat bidang kerja Pengurus Cabang PII Kota Pangkalpinang.
            </p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Berdasarkan UU No. 11 Tahun 2014, cabang berfokus pada kajian teknis kota, keandalan
            bangunan, registrasi STRI, dan kegiatan PKB.
          </p>
        </div>

        {/* Interactive Selector Bar */}
        <div
          role="tablist"
          aria-label="Pilih bidang program kerja"
          className="flex overflow-x-auto border border-slate-700 [scrollbar-width:thin]"
        >
          {initiatives.map((item) => {
            const selected = item.id === activeId;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={`relative flex min-h-[50px] flex-1 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap border-r last:border-r-0 border-slate-700 px-5 py-3 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  selected
                    ? "bg-[#F97316]/15 text-slate-50 after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-[#F97316]"
                    : "text-slate-300 hover:bg-slate-800/60 hover:text-slate-50"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Dossier Plate */}
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center pt-2">
          <div className="space-y-6">
            <div className="flex items-start gap-3.5">
              <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-[#F97316]/50 bg-[#F97316]/15 text-[#FB923C]">
                <ActiveIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-50 sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#FB923C]">
                  {active.focusArea}: {active.focusDetail} · {active.subFocus}
                </p>
              </div>
            </div>

            <p className="max-w-prose text-sm leading-relaxed text-slate-300 sm:text-base">
              {active.lead}
            </p>

            <div className="border-t border-slate-700/70 pt-5 space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Pokok Arahan Kerja Cabang
              </h4>
              <ul className="space-y-2.5">
                {active.recommendations.map((rec) => (
                  <li key={rec} className="flex items-start gap-3 text-sm text-slate-200">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#F97316]" aria-hidden="true" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {active.disciplines.map((disc) => (
                <span
                  key={disc}
                  className="border border-slate-700 bg-slate-800/50 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {disc}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={active.docUrl}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-folio bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-[#FB923C]"
              >
                <span>{active.docLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/6281806701775?text=Halo%20Pengurus%20PII%20Pangkalpinang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 text-sm font-medium text-[#FB923C] underline-offset-4 hover:underline"
              >
                <span>Kontak Sekretariat</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="space-y-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-slate-700 bg-slate-900">
              <Image
                src={active.image}
                alt={active.title}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/75 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
              <span>DOC / {active.id.toUpperCase()}</span>
              <span>Kota Pangkalpinang · Kep. Bangka Belitung</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
