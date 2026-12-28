"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Users, Search } from "lucide-react";
import type { CmsDataMap } from "@/lib/cms-schema";

interface AboutSectionProps {
  data: CmsDataMap["about"];
}

export function AboutSection({ data }: AboutSectionProps) {
  const [activeEpochIndex, setActiveEpochIndex] = useState(0);
  const [activeBoardTab, setActiveBoardTab] = useState(
    Math.min(2, Math.max(0, data.boardSections.length - 1))
  );
  const [boardQuery, setBoardQuery] = useState("");

  const selectedEpoch = data.epochs[activeEpochIndex] ?? data.epochs[0];

  const matchingRoster = useMemo(() => {
    const q = boardQuery.trim().toLowerCase();
    if (!q) {
      const sec = data.boardSections[activeBoardTab] ?? data.boardSections[0];
      return sec ? [{ heading: sec.heading, people: sec.people }] : [];
    }
    return data.boardSections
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
  }, [activeBoardTab, boardQuery, data.boardSections]);

  return (
    <section id="tentang" aria-labelledby="sejarah-heading" className="bg-sunken soft-dot-field py-20 sm:py-24">
      <div className="container space-y-16" data-reveal>
        <div className="grid gap-10 lg:grid-cols-[1.12fr_1fr] lg:items-start">
          <div className="space-y-6">
            <h2 id="sejarah-heading" className="text-section font-display font-bold text-ink">
              {data.homeHeading}
            </h2>
            <p className="max-w-prose text-base font-medium leading-relaxed text-ink">
              {data.historyLead}
            </p>
            <div className="max-w-prose space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {data.historyParagraphs.map((p, idx) => (
                <p key={`hist-p-${idx}`}>{p}</p>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/tentang/sejarah"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-copper-fill px-6 py-2.5 text-sm font-semibold text-copper-on-fill shadow-plate transition-colors hover:bg-copper-hover"
              >
                <span>{data.historyArchiveCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-plate border border-rule bg-surface p-7 shadow-plate sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-rule pb-4">
              <h3 className="flex items-center gap-2 font-display text-base font-semibold text-ink">
                <Clock className="h-4 w-4 text-copper" aria-hidden="true" />
                <span>Linimasa Kelembagaan</span>
              </h3>
              <span className="rounded-full bg-copper-soft px-3 py-1 font-mono text-xs font-semibold text-copper tabular-nums">
                {activeEpochIndex + 1} / {data.epochs.length}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Pilih periode sejarah">
              {data.epochs.map((ep, idx) => {
                const isActive = idx === activeEpochIndex;
                return (
                  <button
                    key={ep.period}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveEpochIndex(idx)}
                    className={`min-h-[44px] rounded-folio border px-2 py-2 font-mono text-xs font-semibold transition-all ${
                      isActive
                        ? "border-copper bg-copper-fill text-copper-on-fill shadow-sm"
                        : "border-rule bg-canvas text-ink-secondary hover:border-copper hover:text-ink"
                    }`}
                  >
                    {ep.period}
                  </button>
                );
              })}
            </div>

            {selectedEpoch && (
              <div className="space-y-4">
                <h4 className="font-display text-xl font-bold text-ink">{selectedEpoch.title}</h4>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {selectedEpoch.description}
                </p>
                <ul className="space-y-2.5 border-t border-rule pt-4">
                  {selectedEpoch.milestones.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm text-ink">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-ambertrust-fill" aria-hidden="true" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr]">
          <div className="flex flex-col justify-between rounded-plate hero-ambient p-8 text-white shadow-lift">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">{data.visionTitle}</h3>
                <p className="mt-4 text-base leading-relaxed text-blue-100">
                  &ldquo;{data.visionText}&rdquo;
                </p>
              </div>

              <div className="border-t border-blue-200/20 pt-5 space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300">
                  {data.missionsHeading}
                </h4>
                <ol className="space-y-3">
                  {data.missions.map((m, idx) => (
                    <li key={`${idx}-${m}`} className="flex items-start gap-3 text-sm text-blue-50">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-400/20 font-mono text-xs font-semibold text-amber-300 tabular-nums">
                        {idx + 1}
                      </span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-8 border-t border-blue-200/20 pt-5">
              <Link
                href="/tentang/visi-misi"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-amber-300 hover:underline"
              >
                <span>{data.visionCtaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-plate border border-rule bg-surface p-6 shadow-plate sm:p-8 space-y-5">
            <div className="flex flex-col gap-4 border-b border-rule pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-1">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                  <Users className="h-5 w-5 text-copper" aria-hidden="true" />
                  <span>{data.boardTitle}</span>
                </h3>
                <p className="font-mono text-xs text-ink-muted">
                  {data.boardSkBadge} · {data.boardSections.length} unit struktural
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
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
                  className="min-h-[44px] w-full rounded-full border border-rule-strong bg-canvas pl-10 pr-4 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
                />
              </div>
            </div>

            {!boardQuery.trim() && (
              <div
                className="flex overflow-x-auto gap-2 pb-2 [scrollbar-width:thin]"
                role="tablist"
                aria-label="Pilih bidang kepengurusan"
              >
                {data.boardSections.map((sec, idx) => {
                  const isActive = idx === activeBoardTab;
                  const shortName =
                    sec.heading.length > 26 ? `${sec.heading.slice(0, 26)}…` : sec.heading;
                  return (
                    <button
                      key={sec.heading}
                      id={`board-tab-${idx}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls="board-tabpanel"
                      title={sec.heading}
                      onClick={() => setActiveBoardTab(idx)}
                      className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        isActive
                          ? "border-copper bg-copper-fill text-copper-on-fill font-semibold"
                          : "border-rule bg-canvas text-ink-secondary hover:border-copper hover:text-ink"
                      }`}
                    >
                      {shortName}
                    </button>
                  );
                })}
              </div>
            )}

            <div
              id="board-tabpanel"
              role={!boardQuery.trim() ? "tabpanel" : undefined}
              aria-labelledby={!boardQuery.trim() ? `board-tab-${activeBoardTab}` : undefined}
              className="max-h-[340px] overflow-y-auto pr-1 [scrollbar-width:thin]"
            >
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
                    <ul className="divide-y divide-rule rounded-folio border border-rule bg-canvas px-4">
                      {sec.people.map((person, idx) => (
                        <li
                          key={`${sec.heading}-${person.name}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                        >
                          <span className="font-medium text-ink">{person.name || person.role}</span>
                          {person.role && person.name && (
                            <span className="rounded-full bg-copper-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-copper">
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

            <div className="flex justify-end pt-2">
              <Link
                href="/tentang/struktur"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-copper hover:underline"
              >
                <span>{data.boardCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
