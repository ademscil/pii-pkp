"use client";

import { useState } from "react";
import { Shield, Award, Briefcase, TrendingUp, Check, X, ArrowRight } from "lucide-react";

interface BenefitPillar {
  id: string;
  badge: string;
  title: string;
  headline: string;
  description: string;
  advantages: string[];
  icon: typeof Award;
}

const pillars: BenefitPillar[] = [
  {
    id: "legal",
    badge: "Otoritas Legal",
    title: "Hak Praktik STRI",
    headline: "Kekuatan Hukum Menandatangani Dokumen Teknis Negara",
    description:
      "Sesuai UU No. 11/2014, hanya Insinyur teregistrasi STRI yang sah menandatangani kajian teknis perizinan (PBG/SLF), dokumen DED, AMDAL, dan persetujuan keselamatan proyek.",
    advantages: [
      "Perlindungan terhadap tuntutan malpraktik rekayasa keteknikan",
      "Kewenangan formal memimpin komisi penilai ahli bangunan & konstruksi",
      "Diakui dalam pengadaan barang & jasa pemerintah (LPSE / LKPP)",
    ],
    icon: Shield,
  },
  {
    id: "career",
    badge: "Jenjang Karier",
    title: "Sertifikasi IPP / IPM / IPU",
    headline: "Pengakuan Kualifikasi Rekayasa Standar Nasional & ASEAN",
    description:
      "Sertifikasi Insinyur Profesional menjadi bukti kompetensi kerja untuk pengadaan proyek, persyaratan jabatan teknis, dan penugasan nasional.",
    advantages: [
      "Penyetaraan kualifikasi keinsinyuran regional ASEAN (ACPE)",
      "Standarisasi billing rate dan remunerasi tenaga ahli teknik",
      "Akses sidang majelis penilai sesuai jadwal resmi PII",
    ],
    icon: Award,
  },
  {
    id: "advocacy",
    badge: "Advokasi Profesi",
    title: "Perlindungan & Jejaring",
    headline: "Pendampingan Hukum & Jejaring Lintas Bidang",
    description:
      "PII membantu anggota dalam sengketa keteknikan, evaluasi kegagalan bangunan, dan koordinasi antar disiplin ilmu teknik di Bangka Belitung.",
    advantages: [
      "Koordinasi bantuan hukum dari tim advokasi PII pusat",
      "Jejaring lintas badan kejuruan (Sipil, Mesin, Tambang, Elektro, PWK)",
      "Rekomendasi cabang untuk penempatan komite teknis daerah",
    ],
    icon: Briefcase,
  },
  {
    id: "knowledge",
    badge: "Pengembangan Diri",
    title: "CPD & Kredit SKPK",
    headline: "Pembaruan Kompetensi Teknis & Kredit Resertifikasi",
    description:
      "Kegiatan Pengembangan Keprofesian Berkelanjutan (PKB) untuk memperbarui pengetahuan teknis, tata ruang, dan aturan terbaru.",
    advantages: [
      "Kredit SKPK resmi terintegrasi SIKI LPJK",
      "Akses webinar dan pelatihan teknis bersama perguruan tinggi mitra",
      "Referensi regulasi dan publikasi keteknikan nasional",
    ],
    icon: TrendingUp,
  },
];

export function BenefitsCarousel() {
  const [activeTab, setActiveTab] = useState<string>("legal");
  const active = pillars.find((p) => p.id === activeTab) ?? pillars[0];
  const ActiveIcon = active.icon;

  return (
    <section
      id="manfaat"
      aria-labelledby="manfaat-heading"
      className="border-b border-rule bg-sunken py-20 sm:py-24"
    >
      <div className="container space-y-12" data-reveal>
        <div className="grid gap-6 border-b border-rule pb-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="space-y-3">
            <h2 id="manfaat-heading" className="text-section font-display font-bold text-ink">
              Manfaat Keanggotaan PII
            </h2>
            <p className="text-base font-medium text-copper">
              Hak praktik resmi, sertifikasi berjenjang, dan pendampingan profesi.
            </p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Keanggotaan PII diperlukan untuk pengurusan STRI, penilaian kompetensi IPP/IPM/IPU,
            serta akses ke layanan advokasi dan kredit SKPK.
          </p>
        </div>

        {/* Hairline Tab Strip */}
        <div
          role="tablist"
          aria-label="Pilar manfaat keanggotaan"
          className="grid border border-rule-strong bg-surface sm:grid-cols-2 lg:grid-cols-4"
        >
          {pillars.map((item) => {
            const selected = item.id === activeTab;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex min-h-[64px] items-center gap-3 border-b sm:border-r last:border-r-0 lg:border-b-0 border-rule px-5 py-4 text-left transition-colors ${
                  selected
                    ? "bg-copper-soft text-ink after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-copper"
                    : "text-ink-secondary hover:bg-canvas hover:text-ink"
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${selected ? "text-copper" : "text-ink-muted"}`}
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    {item.badge}
                  </span>
                  <span className="block font-display text-sm font-bold text-ink">
                    {item.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail Split + Compliance Matrix */}
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-6">
            <div className="flex items-start gap-3.5">
              <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-copper bg-surface text-copper">
                <ActiveIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
                {active.headline}
              </h3>
            </div>

            <p className="max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
              {active.description}
            </p>

            <ul className="divide-y divide-rule border-t border-b border-rule">
              {active.advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-3 py-3 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-status-ok" aria-hidden="true" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://updmember.pii.or.id/auth/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-folio bg-copper-fill px-6 py-3 text-sm font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
            >
              <span>Registrasi Keanggotaan PII</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="border border-rule bg-surface p-6 space-y-5">
            <div className="border-b border-rule pb-3">
              <h3 className="font-display text-base font-bold text-ink">
                Komparasi Legalitas Praktik
              </h3>
              <p className="font-mono text-xs text-ink-muted">Rujukan UU No. 11 Tahun 2014</p>
            </div>

            <div className="space-y-4">
              <div className="border-b border-rule pb-4 space-y-1.5">
                <p className="flex items-center gap-2 text-sm font-semibold text-status-err">
                  <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Praktisi Tanpa STRI / Non-PII</span>
                </p>
                <p className="pl-6 text-xs leading-relaxed text-ink-secondary">
                  Tidak memiliki kewenangan hukum menandatangani kajian teknis formal dan berisiko
                  terkena sanksi administratif maupun pembatalan izin proyek.
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="flex items-center gap-2 text-sm font-semibold text-status-ok">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Insinyur Profesional Ber-STRI Aktif</span>
                </p>
                <p className="pl-6 text-xs leading-relaxed text-ink-secondary">
                  Sah bertindak sebagai penanggung jawab teknis proyek pemerintah maupun swasta,
                  berhak atas standar imbal jasa, serta dinaungi advokasi kode etik PII.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
