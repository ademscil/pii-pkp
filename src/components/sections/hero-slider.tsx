"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, GraduationCap, Briefcase, Award, FileCheck } from "lucide-react";
import type { MonumentMode } from "@/components/three/geodetic-monument";
import type { CmsDataMap } from "@/lib/cms-schema";

const GeodeticMonument = dynamic(
  () =>
    import("@/components/three/geodetic-monument").then(
      (mod) => mod.GeodeticMonument
    ),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-[480px] w-full max-w-[460px] mx-auto items-center justify-center rounded-3xl border border-blue-300/20 bg-white/[0.04]"
        aria-hidden="true"
      >
        <div className="h-28 w-28 rounded-full border-2 border-amber-300/50 animate-pulse" />
      </div>
    ),
  }
);

const pathwayIcons = {
  graduate: GraduationCap,
  practitioner: Briefcase,
  consultant: Award,
};

interface HeroSliderProps {
  data: CmsDataMap["hero"];
}

export function HeroSlider({ data }: HeroSliderProps) {
  const [activePathway, setActivePathway] = useState<MonumentMode>("practitioner");
  const selected =
    data.pathways.find((p) => p.id === activePathway) ?? data.pathways[0];
  const SelectedIcon = pathwayIcons[selected.id] ?? Briefcase;

  return (
    <section
      id="beranda"
      aria-label="Beranda Utama PII Pangkalpinang"
      className="relative w-full overflow-hidden hero-ambient text-white"
    >
      <div
        className="pointer-events-none absolute inset-0 stage-dot-field opacity-70"
        aria-hidden="true"
      />

      <div className="relative container pt-12 pb-12 sm:pt-16 lg:pt-20 lg:pb-16">
        <div className="grid gap-12 lg:grid-cols-[1.16fr_0.94fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-blue-300/25 bg-white/[0.08] px-4 py-2 font-mono text-xs text-blue-100 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
              <span>{data.orgLabel}</span>
              <span className="hidden text-blue-300/50 sm:inline" aria-hidden="true">·</span>
              <span className="tabular-nums text-white">{data.branchLabel}</span>
            </div>

            <div className="space-y-5">
              <h1 className="text-display font-display font-bold text-white">
                {data.headline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
                {data.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={data.primaryCtaHref}
                target={data.primaryCtaHref.startsWith("http") ? "_blank" : undefined}
                rel={data.primaryCtaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition-colors hover:bg-amber-400"
              >
                <span>{data.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href={data.secondaryCtaHref}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-blue-200/30 bg-white/[0.08] px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-amber-300 hover:bg-white/[0.14]"
              >
                <FileCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>{data.secondaryCtaLabel}</span>
              </Link>
            </div>

            <div className="rounded-plate border border-blue-300/20 bg-white/[0.07] p-5 backdrop-blur-md space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-blue-200">
                  {data.pathwayLabel}
                </span>
                <span className="rounded-full bg-amber-400/20 px-3 py-0.5 font-mono text-xs font-semibold text-amber-300 tabular-nums">
                  {selected.badge}
                </span>
              </div>

              <div
                className="grid grid-cols-3 gap-2"
                role="group"
                aria-label="Pilih jalur kompetensi profesi"
              >
                {data.pathways.map((item) => {
                  const isActive = item.id === activePathway;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePathway(item.id)}
                      aria-pressed={isActive}
                      className={`min-h-[52px] rounded-folio border px-3 py-2 text-left transition-all ${
                        isActive
                          ? "border-amber-400 bg-amber-400/20 text-white shadow-md ring-1 ring-amber-400/50"
                          : "border-blue-300/20 bg-white/[0.04] text-blue-100 hover:bg-white/[0.1]"
                      }`}
                    >
                      <span className="block font-display text-xs font-bold sm:text-sm">
                        {item.shortLabel}
                      </span>
                      <span
                        className={`mt-0.5 block font-mono text-[11px] ${
                          isActive ? "text-amber-200" : "text-blue-200/75"
                        }`}
                      >
                        {item.role}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 rounded-folio bg-white/[0.06] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                    <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="font-display text-sm font-semibold text-white">
                      {selected.title}
                    </p>
                    <p className="text-xs leading-relaxed text-blue-100/85">
                      {selected.subtitle}
                    </p>
                  </div>
                </div>
                <a
                  href={selected.actionHref}
                  target={selected.actionHref.startsWith("http") ? "_blank" : undefined}
                  rel={selected.actionHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-amber-300 transition-colors hover:bg-amber-400 hover:text-slate-950"
                >
                  <span>{selected.actionText}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="relative">
            <GeodeticMonument
              mode={activePathway}
              pathway={selected}
              characterImageUrl={data.characterImageUrl}
              characterAlt={data.characterAlt}
            />
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-4 rounded-plate border border-blue-300/20 bg-white/[0.06] p-6 backdrop-blur-sm sm:grid-cols-4">
          {data.metrics.map((m) => (
            <div key={m.label} className="space-y-1 px-2">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-blue-200/85">
                {m.label}
              </dt>
              <dd
                data-count-to={m.count}
                data-count-suffix={m.suffix}
                suppressHydrationWarning
                className="font-display text-3xl font-bold text-white tabular-nums sm:text-4xl"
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
