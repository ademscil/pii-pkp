"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import { ArrowRight, CheckCircle2, FileText, Award, MessageSquare } from "lucide-react";
import { FaipBenchmarkChart } from "@/components/charts/faip-benchmark-chart";
import type { CmsDataMap } from "@/lib/cms-schema";

interface ServicesSectionProps {
  data: CmsDataMap["services"];
  whatsappDigits: string;
}

export function ServicesSection({ data, whatsappDigits }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<string>(data.tracks[0]?.id ?? "ipp");
  const [checkedCriteria, setCheckedCriteria] = useState<Record<string, boolean>>({});
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = Math.max(0, data.tracks.findIndex((t) => t.id === activeTab));
  const activeTrack = data.tracks[activeIndex] ?? data.tracks[0];

  const handleToggleCheck = (index: number) => {
    const key = `${activeTrack.id}-${index}`;
    setCheckedCriteria((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const nextIdx = (idx + 1) % data.tracks.length;
      setActiveTab(data.tracks[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prevIdx = (idx - 1 + data.tracks.length) % data.tracks.length;
      setActiveTab(data.tracks[prevIdx].id);
      tabRefs.current[prevIdx]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveTab(data.tracks[0].id);
      tabRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      const last = data.tracks.length - 1;
      setActiveTab(data.tracks[last].id);
      tabRefs.current[last]?.focus();
    }
  };

  const completedCount = activeTrack.criteria.filter(
    (_, idx) => checkedCriteria[`${activeTrack.id}-${idx}`]
  ).length;
  const progressPct = Math.round((completedCount / Math.max(1, activeTrack.criteria.length)) * 100);
  const isAllCompleted = completedCount === activeTrack.criteria.length;

  return (
    <section id="layanan" aria-labelledby="layanan-heading" className="bg-canvas py-20 sm:py-24">
      <div className="container space-y-12" data-reveal>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="space-y-3">
            <h2 id="layanan-heading" className="text-section font-display font-bold text-ink">
              {data.heading}
            </h2>
            <p className="text-base font-medium text-copper">{data.subheading}</p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {data.description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Jenjang sertifikasi insinyur"
          className="flex gap-2 overflow-x-auto rounded-2xl border border-rule bg-sunken p-1.5 [scrollbar-width:thin]"
        >
          {data.tracks.map((track, idx) => {
            const isActive = track.id === activeTrack.id;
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
                aria-controls={`panel-${track.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(track.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative flex min-h-[46px] flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-folio px-4 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-surface font-semibold text-copper shadow-plate after:absolute after:inset-x-4 after:bottom-1 after:border-b-2 after:border-copper"
                    : "text-ink-secondary hover:bg-surface hover:text-ink"
                }`}
              >
                <span className="font-mono text-xs font-semibold tabular-nums">{track.code}</span>
                <span>{track.tabLabel}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${activeTrack.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTrack.id}`}
          tabIndex={0}
          className="outline-none"
        >
          <div className="grid gap-8 lg:grid-cols-[1.32fr_1fr]">
            <div className="rounded-plate border border-rule bg-surface p-7 shadow-plate sm:p-9 space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums">
                  <span className="rounded-full bg-copper-soft px-3 py-1 font-semibold text-copper">
                    {activeTrack.badge}
                  </span>
                  <span className="rounded-full bg-sunken px-3 py-1 text-ink-secondary">
                    {activeTrack.minExp}
                  </span>
                  <span className="rounded-full bg-ambertrust-soft px-3 py-1 font-semibold text-ambertrust">
                    {activeTrack.credits}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                  {activeTrack.title} ({activeTrack.code})
                </h3>

                <p className="max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {activeTrack.description}
                </p>
              </div>

              <div className="border-t border-rule pt-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="font-display text-base font-semibold text-ink flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-copper" aria-hidden="true" />
                    <span>{data.checklistHeading}</span>
                  </h4>
                  <span
                    className={`rounded-full font-mono text-xs font-semibold tabular-nums px-3 py-1 ${
                      isAllCompleted
                        ? "bg-status-ok-soft text-status-ok"
                        : "bg-sunken text-ink-secondary"
                    }`}
                  >
                    {completedCount}/{activeTrack.criteria.length} ({progressPct}%)
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-valuenow={progressPct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`Kesiapan persyaratan ${activeTrack.code}`}
                  className="h-2 w-full overflow-hidden rounded-full bg-sunken"
                >
                  <div
                    className="h-full rounded-full bg-copper-fill transition-[width] duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <ul className="space-y-2.5">
                  {activeTrack.criteria.map((criterion, idx) => {
                    const checked = Boolean(checkedCriteria[`${activeTrack.id}-${idx}`]);
                    return (
                      <li key={`${activeTrack.id}-${idx}`}>
                        <label
                          className={`flex min-h-[48px] cursor-pointer items-start gap-3 rounded-folio border px-4 py-3 text-sm transition-colors ${
                            checked
                              ? "border-copper bg-copper-soft text-ink font-medium"
                              : "border-rule bg-canvas text-ink-secondary hover:border-copper"
                          }`}
                        >
                          <input
                            id={`criteria-${activeTrack.id}-${idx}`}
                            name={`criteria-${activeTrack.id}-${idx}`}
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleCheck(idx)}
                            className="mt-1 h-4 w-4 shrink-0 cursor-pointer"
                          />
                          <span>{criterion}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>

                {isAllCompleted && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-folio bg-status-ok-soft px-4 py-3 text-xs font-medium text-status-ok"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{data.checklistCompleteMessage}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-rule pt-6 space-y-3">
                <h4 className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
                  <FileText className="h-4 w-4 text-copper" aria-hidden="true" />
                  <span>{data.documentsHeading}</span>
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {activeTrack.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-center gap-2.5 rounded-folio bg-sunken px-3.5 py-2.5 text-xs text-ink-secondary"
                    >
                      <span className="h-2 w-2 shrink-0 rounded-full bg-ambertrust-fill" aria-hidden="true" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="flex flex-col gap-6 rounded-plate border border-rule bg-surface p-7 shadow-plate">
              <div className="grid grid-cols-2 gap-4 rounded-folio bg-sunken p-4">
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
                    {data.legalBasisLabel}
                  </span>
                </div>
                <div className="col-span-2 border-t border-rule pt-3">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Profil Sasaran
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {activeTrack.targetAudience}
                  </p>
                </div>
              </div>

              <FaipBenchmarkChart
                activeTrackId={activeTrack.id}
                heading={data.chartHeading}
                benchmarks={data.faipBenchmarks}
              />

              <div className="mt-auto space-y-2.5 pt-2">
                <a
                  href={activeTrack.ctaUrl}
                  target={activeTrack.ctaUrl.startsWith("http") ? "_blank" : undefined}
                  rel={activeTrack.ctaUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-copper-fill px-5 py-3 text-sm font-semibold text-copper-on-fill shadow-plate transition-colors hover:bg-copper-hover"
                >
                  <span>{activeTrack.ctaText}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                    `Halo Sekretariat PII Pangkalpinang, saya ingin konsultasi mengenai ${activeTrack.code}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-rule-strong bg-canvas px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>{data.whatsappCtaLabel}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {data.supportPillars.map((col, i) => (
            <div
              key={col.title}
              className="rounded-plate border border-rule bg-surface p-6 shadow-plate space-y-2.5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-copper-soft font-mono text-xs font-bold text-copper tabular-nums">
                0{i + 1}
              </span>
              <h3 className="font-display text-base font-bold text-ink">{col.title}</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">{col.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
