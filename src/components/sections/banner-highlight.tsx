"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Droplets, Cpu, Lightbulb, Anchor } from "lucide-react";
import type { CmsDataMap } from "@/lib/cms-schema";

const iconMap = {
  droplets: Droplets,
  cpu: Cpu,
  lightbulb: Lightbulb,
  anchor: Anchor,
};

interface BannerHighlightProps {
  data: CmsDataMap["programs"];
  whatsappDigits: string;
}

export function BannerHighlight({ data, whatsappDigits }: BannerHighlightProps) {
  const [activeId, setActiveId] = useState<string>(data.items[0]?.id ?? "");
  const active = data.items.find((i) => i.id === activeId) ?? data.items[0];
  const ActiveIcon = iconMap[active.iconKey] ?? Droplets;

  return (
    <section
      id="inisiatif"
      aria-labelledby="inisiatif-heading"
      className="relative overflow-hidden hero-ambient py-20 text-white sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 stage-dot-field opacity-65" aria-hidden="true" />

      <div className="relative container space-y-10" data-reveal>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="space-y-3">
            <h2 id="inisiatif-heading" className="text-section font-display font-bold text-white">
              {data.heading}
            </h2>
            <p className="text-base font-medium text-amber-300">{data.subheading}</p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
            {data.description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih bidang program kerja"
          className="flex flex-wrap gap-2"
        >
          {data.items.map((item) => {
            const selected = item.id === active.id;
            const Icon = iconMap[item.iconKey] ?? Droplets;
            return (
              <button
                key={item.id}
                id={`program-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`program-panel-${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`inline-flex min-h-[46px] items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  selected
                    ? "border-amber-400 bg-amber-400/20 text-white shadow-lg ring-1 ring-amber-400/50"
                    : "border-blue-300/25 bg-white/[0.06] text-blue-100 hover:bg-white/[0.12]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.category}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`program-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`program-tab-${active.id}`}
          className="grid gap-10 rounded-plate border border-blue-300/20 bg-white/[0.06] p-6 backdrop-blur-md sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:items-center"
        >
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-amber-300">
                  {active.focusArea}: {active.focusDetail} · {active.subFocus}
                </p>
              </div>
            </div>

            <p className="max-w-prose text-sm leading-relaxed text-blue-100/90 sm:text-base">
              {active.lead}
            </p>

            <ul className="space-y-2.5 border-t border-blue-200/15 pt-5">
              {active.recommendations.map((rec) => (
                <li key={rec} className="flex items-start gap-3 text-sm text-white">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {active.disciplines.map((disc) => (
                <span
                  key={disc}
                  className="rounded-full border border-blue-200/25 bg-white/[0.07] px-3 py-1 font-mono text-xs text-blue-100"
                >
                  {disc}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={active.docUrl}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-amber-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
              >
                <span>{active.docLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                  "Halo Pengurus PII Pangkalpinang"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-1.5 text-sm font-medium text-amber-300 underline-offset-4 hover:underline"
              >
                <span>{data.secretariatCtaLabel}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="space-y-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-plate border border-blue-200/25 bg-blue-950 shadow-2xl">
              <Image
                src={active.image}
                alt={active.title}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 font-mono text-[11px] text-blue-200/75">
              <span>{active.category}</span>
              <span>Kota Pangkalpinang</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
