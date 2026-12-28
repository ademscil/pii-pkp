"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Award,
  MessageSquare,
} from "lucide-react";
import { FaipBenchmarkChart } from "@/components/charts/faip-benchmark-chart";

interface CertificationTrack {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  badge: string;
  minExp: string;
  credits: string;
  description: string;
  targetAudience: string;
  criteria: string[];
  documents: string[];
  majelisDuration: string;
  ctaText: string;
  ctaUrl: string;
}

const tracks: CertificationTrack[] = [
  {
    id: "ipp",
    code: "IPP",
    tabLabel: "Pratama",
    title: "Insinyur Profesional Pratama",
    badge: "Karier Pratama",
    minExp: "Pengalaman ≥ 3 Tahun",
    credits: "Skor FAIP min. 600",
    description:
      "Jenjang kualifikasi awal bagi sarjana teknik atau terapan yang telah bekerja mandiri dalam bidang keinsinyuran selama minimal 3 tahun berturut-turut.",
    targetAudience:
      "Site Engineer, Junior Design Engineer, QC Inspector, dan Field Supervisor proyek kepulauan.",
    criteria: [
      "Ijazah S.T. / S.Tr.T terakreditasi BAN-PT atau gelar Insinyur (Ir.)",
      "KTA PII aktif masa berlaku berjalan",
      "Portofolio minimum 2 proyek rekayasa selesai atau berjalan",
      "Dokumentasi Continuing Professional Development (CPD) dasar",
    ],
    documents: [
      "Formulir Aplikasi Insinyur Profesional (FAIP)",
      "Salinan Legalisir Ijazah & Transkrip",
      "Surat Keterangan Pengalaman Kerja",
      "Sertifikat Pelatihan Keteknikan / SKK",
    ],
    majelisDuration: "3–5 Minggu",
    ctaText: "Akses Formulir FAIP",
    ctaUrl: "https://simpore.pii.or.id/",
  },
  {
    id: "ipm",
    code: "IPM",
    tabLabel: "Madya",
    title: "Insinyur Profesional Madya",
    badge: "Karier Madya",
    minExp: "Pengalaman ≥ 8 Tahun",
    credits: "Skor FAIP min. 1.200",
    description:
      "Kualifikasi bagi insinyur yang telah memimpin proyek rekayasa keteknikan, memikul tanggung jawab manajerial, dan membimbing tim teknis lapangan.",
    targetAudience:
      "Project Manager, Lead Engineer, Konsultan Perencana, Kepala Divisi Engineering & Pabrik.",
    criteria: [
      "Telah berstatus IPP minimal 3 tahun atau pengalaman profesional ≥ 8 tahun",
      "Memimpin minimal 1 studi kelayakan atau perancangan rekayasa kompleks",
      "Kontribusi inovasi teknologi atau optimasi proses industri",
      "Pemenuhan minimal 50 jam SKPK / CPD dalam 3 tahun terakhir",
    ],
    documents: [
      "FAIP Lengkap beserta lampiran kalkulasi teknis",
      "Laporan Portofolio Proyek Utama & Bukti Tanda Tangan",
      "Rekomendasi 2 Insinyur IPM/IPU Sejenis",
      "KTA PII aktif & Bebas Pelanggaran Etika Profesi",
    ],
    majelisDuration: "4–6 Minggu",
    ctaText: "Panduan Penilaian IPM",
    ctaUrl: "https://registrasi.pii.or.id/layanan/sertifikasi",
  },
  {
    id: "ipu",
    code: "IPU",
    tabLabel: "Utama",
    title: "Insinyur Profesional Utama",
    badge: "Otoritas Tertinggi",
    minExp: "Pengalaman ≥ 15 Tahun",
    credits: "Skor FAIP min. 3.000",
    description:
      "Jenjang kompetensi tertinggi nasional bagi insinyur berpengalaman yang menghasilkan kebijakan teknis, paten, atau perancangan fasilitas penting.",
    targetAudience:
      "Direktur Teknik, Principal Consultant, Ahli Utama Instansi, Penilai Kegagalan Bangunan.",
    criteria: [
      "Telah berstatus IPM minimal 4 tahun atau rekam jejak kepakaran ≥ 15 tahun",
      "Karya teknik diakui secara luas (paten, fasilitas vital, atau regulasi teknis)",
      "Aktif sebagai pengajar, pembicara seminar, atau mentor profesi",
      "Lolos wawancara pleno Dewan Majelis Penilai Nasional",
    ],
    documents: [
      "FAIP Tingkat Lanjut beserta ringkasan hasil proyek",
      "Koleksi Laporan Rekayasa Kunci & Bukti Kepemilikan",
      "Rekomendasi tertulis 3 Insinyur IPU",
      "Makalah Orasi Keinsinyuran",
    ],
    majelisDuration: "6–8 Minggu",
    ctaText: "Mulai Jalur IPU",
    ctaUrl: "https://simpore.pii.or.id/",
  },
  {
    id: "stri",
    code: "STRI",
    tabLabel: "Registrasi Legal",
    title: "Surat Tanda Registrasi Insinyur",
    badge: "Mandat UU 11/2014",
    minExp: "Wajib Praktik Legal",
    credits: "Masa Berlaku 5 Tahun",
    description:
      "Izin resmi negara untuk menjalankan praktik keinsinyuran dan menandatangani dokumen teknis formal (DED, AMDAL, kajian tambang, perizinan PBG).",
    targetAudience:
      "Seluruh insinyur penanggung jawab teknis proyek, konsultan bersertifikasi, dan pengawas K3.",
    criteria: [
      "Memiliki Sertifikat Insinyur Profesional (IPP / IPM / IPU) aktif",
      "Memiliki gelar akademik Insinyur (Ir.) dari kampus terakreditasi",
      "KTA PII aktif masa berlaku berjalan",
      "Pakta integritas Kode Etik Catur Karsa Sapta Dharma",
    ],
    documents: [
      "Salinan Sertifikat Insinyur Profesional",
      "Salinan Ijazah Program Profesi Insinyur (PPI)",
      "Pasfoto formal latar belakang merah",
      "Bukti bayar PNBP registrasi STRI resmi",
    ],
    majelisDuration: "2–3 Minggu",
    ctaText: "Penerbitan STRI",
    ctaUrl: "https://updmember.pii.or.id/",
  },
  {
    id: "ppi",
    code: "PPI",
    tabLabel: "Profesi / RPL",
    title: "Program Profesi Insinyur / RPL",
    badge: "Pendidikan Profesi",
    minExp: "S.T. / S.Tr.T",
    credits: "24 SKS",
    description:
      "Program pendidikan profesi untuk menyematkan gelar resmi Insinyur (Ir.) melalui kuliah reguler atau Rekognisi Pembelajaran Lampau (RPL).",
    targetAudience:
      "Sarjana Teknik fresh graduate maupun praktisi berpengalaman yang belum bergelar profesi Ir.",
    criteria: [
      "Lulusan Sarjana Teknik (S.T.) atau Sarjana Terapan Teknik (S.Tr.T)",
      "Jalur RPL: Pengalaman kerja teknik minimal 4 tahun berturut-turut",
      "Menyusun portofolio rekayasa sesuai rubrik 24 SKS kampus mitra",
      "Terdaftar sebagai anggota muda PII",
    ],
    documents: [
      "Ijazah & Transkrip Akademik S1/D4 Teknik",
      "Portofolio RPL (Laporan Proyek, Desain, SOP)",
      "Surat Rekomendasi Pimpinan Tempat Bekerja",
      "Surat Keterangan Sehat & Berkelakuan Baik",
    ],
    majelisDuration: "1–2 Semester",
    ctaText: "Mitra Kampus PPI",
    ctaUrl: "https://registrasi.pii.or.id/layanan/sertifikasi",
  },
];

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState<string>("ipp");
  const [checkedCriteria, setCheckedCriteria] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(0, tracks.findIndex((t) => t.id === activeTab));
  const activeTrack = tracks[activeIndex];

  const handleToggleCheck = (index: number) => {
    const key = `${activeTab}-${index}`;
    setCheckedCriteria((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (idx + 1) % tracks.length;
      setActiveTab(tracks[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx = (idx - 1 + tracks.length) % tracks.length;
      setActiveTab(tracks[prevIdx].id);
      tabRefs.current[prevIdx]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveTab(tracks[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      const last = tracks.length - 1;
      setActiveTab(tracks[last].id);
      tabRefs.current[last]?.focus();
    }
  };

  const completedCount = activeTrack.criteria.filter(
    (_, idx) => checkedCriteria[`${activeTab}-${idx}`]
  ).length;
  const progressPct = Math.round((completedCount / activeTrack.criteria.length) * 100);
  const isAllCompleted = completedCount === activeTrack.criteria.length;

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="border-b border-rule bg-canvas py-20 sm:py-24"
    >
      <div className="container space-y-12" data-reveal>
        {/* Header — no kicker above heading */}
        <div className="grid gap-6 border-b border-rule pb-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="space-y-3">
            <h2 id="layanan-heading" className="text-section font-display font-bold text-ink">
              Jenjang Sertifikasi & Simulasi FAIP
            </h2>
            <p className="text-base font-medium text-copper">
              Alur pengakuan kompetensi profesi sesuai mandat UU No. 11 Tahun 2014.
            </p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Pilih jenjang sertifikasi di bawah untuk mengukur kesiapan portofolio secara mandiri,
            membandingkan ambang skor FAIP, serta mengunduh daftar berkas verifikasi cabang.
          </p>
        </div>

        {/* Single-row horizontally scrollable accessible tablist (underline via border pseudo-element) */}
        <div
          role="tablist"
          aria-label="Jenjang sertifikasi insinyur"
          className="flex overflow-x-auto border-b border-rule [scrollbar-width:thin]"
        >
          {tracks.map((track, idx) => {
            const isActive = track.id === activeTab;
            return (
              <button
                key={track.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`tab-${track.id}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(track.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative flex min-h-[48px] shrink-0 items-center gap-2.5 whitespace-nowrap px-5 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-copper after:absolute after:inset-x-0 after:bottom-0 after:border-b-2 after:border-copper"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                <span className="font-mono text-xs font-semibold tabular-nums">
                  {track.code}
                </span>
                <span>{track.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tabpanel (Flattened architectural split — no nested cards) */}
        <div
          role="tabpanel"
          aria-labelledby={`tab-${activeTrack.id}`}
          tabIndex={0}
          className="outline-none"
        >
          <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
            {/* Left: Track overview + interactive self-assessment checklist */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tabular-nums">
                  <span className="border border-rule-strong bg-surface px-2.5 py-1 font-semibold text-ink">
                    {activeTrack.badge}
                  </span>
                  <span className="text-ink-secondary">{activeTrack.minExp}</span>
                  <span className="text-copper font-semibold">{activeTrack.credits}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  {activeTrack.title} ({activeTrack.code})
                </h3>

                <p className="max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {activeTrack.description}
                </p>
              </div>

              {/* Self-Assessment Checklist */}
              <div className="border-t border-rule pt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="font-display text-base font-semibold text-ink flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-copper" aria-hidden="true" />
                    <span>Simulasi Kesiapan Berkas Mandiri</span>
                  </h4>
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums px-2.5 py-1 border ${
                      isAllCompleted
                        ? "border-status-ok bg-status-ok-soft text-status-ok"
                        : "border-rule bg-sunken text-ink-secondary"
                    }`}
                  >
                    {completedCount}/{activeTrack.criteria.length} ({progressPct}%)
                  </span>
                </div>

                {/* Progress meter */}
                <div
                  role="progressbar"
                  aria-valuenow={progressPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Kesiapan persyaratan ${activeTrack.code}`}
                  className="h-1.5 w-full bg-sunken"
                >
                  <div
                    className="h-full bg-copper-fill transition-[width] duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <ul className="divide-y divide-rule border-t border-b border-rule">
                  {activeTrack.criteria.map((criterion, idx) => {
                    const checked = Boolean(checkedCriteria[`${activeTab}-${idx}`]);
                    return (
                      <li key={criterion}>
                        <label className="flex min-h-[48px] cursor-pointer items-start gap-3 py-3 text-sm text-ink transition-colors hover:bg-sunken/50 px-2">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleCheck(idx)}
                            className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-copper"
                          />
                          <span className={checked ? "text-ink font-medium" : "text-ink-secondary"}>
                            {criterion}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>

                {isAllCompleted && (
                  <div
                    role="status"
                    className="flex items-start gap-3 border border-status-ok bg-status-ok-soft px-4 py-3 text-xs font-medium text-status-ok"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      Persyaratan dasar {activeTrack.code} telah terpenuhi. Ajukan berkas Anda ke
                      portal resmi atau konsultasikan portofolio bersama Sekretariat Cabang.
                    </span>
                  </div>
                )}
              </div>

              {/* Documents Checklist */}
              <div className="border-t border-rule pt-6 space-y-3">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
                  <FileText className="h-4 w-4 text-copper" aria-hidden="true" />
                  <span>Dokumen Portofolio Utama</span>
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {activeTrack.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-2.5 border-b border-rule pb-2 text-xs text-ink-secondary"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-copper" aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Metadata Sheet + Recharts FAIP Benchmark */}
            <aside className="flex flex-col gap-6 border border-rule bg-surface p-6 survey-ticks">
              <div className="grid grid-cols-2 gap-4 border-b border-rule pb-5">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Estimasi Sidang
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-ink tabular-nums">
                    {activeTrack.majelisDuration}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Basis Hukum
                  </span>
                  <span className="mt-1 block font-display text-lg font-bold text-ink tabular-nums">
                    UU 11/2014
                  </span>
                </div>
                <div className="col-span-2 pt-2">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Profil Sasaran
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {activeTrack.targetAudience}
                  </p>
                </div>
              </div>

              <FaipBenchmarkChart activeTrackId={activeTrack.id} />

              <div className="mt-auto space-y-2.5 pt-2">
                <a
                  href={activeTrack.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-folio bg-copper-fill px-5 py-3 text-sm font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
                >
                  <span>{activeTrack.ctaText}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`https://wa.me/6281806701775?text=Halo%20Sekretariat%20PII%20Pangkalpinang,%20saya%20ingin%20konsultasi%20mengenai%20${activeTrack.code}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-folio border border-rule-strong bg-canvas px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Konsultasi via WhatsApp Cabang</span>
                </a>
              </div>
            </aside>
          </div>
        </div>

        {/* Hairline Service Architecture Row (no cards inside cards) */}
        <div className="grid divide-y divide-rule border-t border-b border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              title: "Verifikasi Dokumen Cabang",
              body: "Sekretariat Pangkalpinang meninjau kelengkapan berkas FAIP dan SKK sebelum pengajuan ke sistem nasional untuk mengurangi revisi.",
            },
            {
              title: "Klinik Penulisan FAIP",
              body: "Pendampingan penyusunan narasi portofolio rekayasa Bangka Belitung bersama insinyur senior IPM/IPU sesuai rubrik baku PII.",
            },
            {
              title: "Advokasi & Perlindungan Profesi",
              body: "Koordinasi perlindungan hukum dan etika keinsinyuran bagi pemegang STRI aktif melalui Dewan Kehormatan dan tim advokasi pusat.",
            },
          ].map((col) => (
            <div key={col.title} className="py-6 md:px-6 md:first:pl-0 md:last:pr-0 space-y-2">
              <h3 className="font-display text-base font-bold text-ink">{col.title}</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{col.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { ServicesSection as Services };
