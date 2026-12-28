"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Users, Search } from "lucide-react";
import { aboutContent } from "@/data/site-content";

const { history, vision, board } = aboutContent;

const epochs = [
  {
    period: "UU 11/2014",
    title: "Mandat Regulasi & Payung Hukum Nasional",
    description:
      "Persatuan Insinyur Indonesia merupakan satu-satunya organisasi profesi keinsinyuran yang diakui undang-undang di Indonesia untuk menyelenggarakan registrasi insinyur, penerbitan STRI, dan pembinaan profesi.",
    milestones: [
      "Kewajiban kepemilikan Surat Tanda Registrasi Insinyur (STRI)",
      "Penyelenggaraan Program Profesi Insinyur (PPI) bersama perguruan tinggi",
      "Pengawasan praktik keinsinyuran dan sertifikasi Insinyur Profesional (IPP/IPM/IPU)",
    ],
  },
  {
    period: "Kode Etik",
    title: "Kode Etik Catur Karsa & Sapta Dharma",
    description:
      "Anggota PII mematuhi kode etik keinsinyuran Indonesia terkait keselamatan publik, kejujuran teknis, dan kelestarian lingkungan.",
    milestones: [
      "Mengutamakan keselamatan, kesehatan, dan kesejahteraan masyarakat",
      "Bekerja sesuai kompetensi dan keahlian yang terverifikasi",
      "Menjaga nama baik profesi dan kelestarian lingkungan",
    ],
  },
  {
    period: "2024–2027",
    title: "Kepengurusan Cabang Kota Pangkalpinang",
    description:
      "Pengurus Cabang PII Kota Pangkalpinang periode 2024–2027 dipimpin Ir. Hadi Fitriyansyah, ST., M.PWK. Kegiatannya mencakup kajian drainase kota, pendampingan STRI, dan pelayanan anggota.",
    milestones: [
      "Kajian drainase perkotaan dan penerapan metode zero run-off",
      "Pendampingan pengajuan STRI bagi sarjana teknik dan praktisi daerah",
      "Koordinasi dengan Korwil Sumatera III dan PII Wilayah Babel",
    ],
  },
];

export function AboutSection() {
  const [activeEpochIndex, setActiveEpochIndex] = useState(0);
  const [activeBoardTab, setActiveBoardTab] = useState(2); // Default to Pengurus Cabang
  const [boardQuery, setBoardQuery] = useState("");

  const selectedEpoch = epochs[activeEpochIndex];

  const matchingRoster = useMemo(() => {
    const q = boardQuery.trim().toLowerCase();
    if (!q) {
      const sec = board.sections[activeBoardTab] ?? board.sections[0];
      return [{ heading: sec.heading, people: sec.people }];
    }
    return board.sections
      .map((sec) => ({
        heading: sec.heading,
        people: sec.people.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.role.toLowerCase().includes(q) ||
            sec.heading.toLowerCase().includes(q)
        ),
      }))
      .filter((sec) => sec.people.length > 0);
  }, [activeBoardTab, boardQuery]);

  return (
    <section
      id="tentang"
      aria-labelledby="sejarah-heading"
      className="border-b border-rule bg-canvas drafting-grid py-20 sm:py-24"
    >
      <div className="container space-y-20" data-reveal>
        {/* Part 1: History + Interactive Epoch Plate */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div className="space-y-6">
            <h2 id="sejarah-heading" className="text-section font-display font-bold text-ink">
              Organisasi Profesi Insinyur Pangkalpinang
            </h2>
            <p className="max-w-prose text-base font-medium leading-relaxed text-ink">
              {history.lead}
            </p>
            <div className="max-w-prose space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {history.paragraphs.map((p, idx) => (
                <p key={`hist-p-${idx}`}>{p}</p>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/tentang/sejarah"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-folio border border-rule-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
              >
                <span>Telusuri Arsip Sejarah</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border border-rule-strong bg-surface p-6 sm:p-8 survey-ticks">
            <div className="flex items-center justify-between border-b border-rule pb-4">
              <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
                <Clock className="h-4 w-4 text-copper" aria-hidden="true" />
                <span>Linimasa Kelembagaan</span>
              </h3>
              <span className="font-mono text-xs text-copper tabular-nums">
                {activeEpochIndex + 1} / {epochs.length}
              </span>
            </div>

            <div
              className="mt-5 grid grid-cols-3 border border-rule"
              role="group"
              aria-label="Pilih periode sejarah"
            >
              {epochs.map((ep, idx) => {
                const isActive = idx === activeEpochIndex;
                return (
                  <button
                    key={ep.period}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveEpochIndex(idx)}
                    className={`min-h-[44px] border-r last:border-r-0 border-rule px-2 py-2 font-mono text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-copper-soft text-copper border-b-2 border-b-copper"
                        : "bg-canvas text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {ep.period}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-4">
              <h4 className="font-display text-xl font-bold text-ink">{selectedEpoch.title}</h4>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {selectedEpoch.description}
              </p>
              <ul className="space-y-2.5 border-t border-rule pt-4">
                {selectedEpoch.milestones.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-sm text-ink">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-copper" aria-hidden="true" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Part 2: Visi-Misi Monolith & Searchable Board Roster */}
        <div className="grid gap-10 border-t border-rule pt-16 lg:grid-cols-[0.88fr_1.32fr]">
          <div className="flex flex-col justify-between bg-folio-dark p-7 text-slate-50 sm:p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-slate-50">
                  Visi & Nilai Organisasi
                </h3>
                <p className="mt-4 text-base leading-relaxed text-slate-200">
                  &ldquo;{vision.vision}&rdquo;
                </p>
              </div>

              <div className="border-t border-slate-700/70 pt-5 space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#FB923C]">
                  Misi Cabang
                </h4>
                <ol className="space-y-3">
                  {vision.missions.map((m, idx) => (
                    <li key={m} className="flex items-start gap-3 text-sm text-slate-300">
                      <span className="font-mono text-xs font-semibold text-[#FB923C] tabular-nums mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-700/70 pt-5">
              <Link
                href="/tentang/visi-misi"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#FB923C] hover:underline"
              >
                <span>Baca Rumusan Lengkap</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border border-rule bg-surface p-6 sm:p-8 space-y-5">
            <div className="flex flex-col gap-4 border-b border-rule pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                  <Users className="h-5 w-5 text-copper" aria-hidden="true" />
                  <span>Susunan Pengurus 2024–2027</span>
                </h3>
                <p className="font-mono text-xs text-ink-muted">
                  SK Pengurus Pusat PII · {board.sections.length} unit struktural
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  id="board-search-home"
                  name="boardSearch"
                  type="search"
                  value={boardQuery}
                  onChange={(e) => setBoardQuery(e.target.value)}
                  aria-label="Cari nama atau bidang pengurus"
                  placeholder="Cari nama atau jabatan..."
                  className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas pl-9 pr-3 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
                />
              </div>
            </div>

            {!boardQuery.trim() && (
              <div
                className="flex overflow-x-auto gap-1.5 pb-2 [scrollbar-width:thin]"
                role="tablist"
                aria-label="Pilih bidang kepengurusan"
              >
                {board.sections.map((sec, idx) => {
                  const isActive = idx === activeBoardTab;
                  const shortName =
                    sec.heading.length > 26 ? `${sec.heading.slice(0, 26)}…` : sec.heading;
                  return (
                    <button
                      key={sec.heading}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      title={sec.heading}
                      onClick={() => setActiveBoardTab(idx)}
                      className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-folio border px-3 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? "border-copper bg-copper-soft text-copper font-semibold"
                          : "border-rule bg-canvas text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {shortName}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="max-h-[340px] overflow-y-auto pr-1 [scrollbar-width:thin]">
              {matchingRoster.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-muted">
                  Tidak ada pengurus yang cocok dengan pencarian &ldquo;{boardQuery}&rdquo;.
                </p>
              ) : (
                matchingRoster.map((sec) => (
                  <div key={sec.heading} className="mb-5 last:mb-0">
                    <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wide text-copper">
                      {sec.heading}
                    </h4>
                    <ul className="divide-y divide-rule border-t border-b border-rule">
                      {sec.people.map((person, idx) => (
                        <li
                          key={`${sec.heading}-${person.name}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                        >
                          <span className="font-medium text-ink">
                            {person.name || person.role}
                          </span>
                          {person.role && person.name && (
                            <span className="font-mono text-xs text-ink-muted">
                              {person.role}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-end border-t border-rule pt-4">
              <Link
                href="/tentang/struktur"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-copper hover:underline"
              >
                <span>Buka Direktori Struktur Lengkap</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
