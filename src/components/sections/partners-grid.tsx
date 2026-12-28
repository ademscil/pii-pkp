"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CmsDataMap } from "@/lib/cms-schema";

interface PartnersGridProps {
  data: CmsDataMap["partners"];
}

export function PartnersGrid({ data }: PartnersGridProps) {
  const [selectedCat, setSelectedCat] = useState(data.categories[0] ?? "Semua");

  const filtered =
    selectedCat === "Semua"
      ? data.items
      : data.items.filter((p) => p.category === selectedCat);

  return (
    <section id="mitra" aria-labelledby="mitra-heading" className="bg-sunken py-20 sm:py-24">
      <div className="container space-y-10" data-reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h2 id="mitra-heading" className="text-section font-display font-bold text-ink">
              {data.heading}
            </h2>
            <p className="text-base font-medium text-copper">{data.subheading}</p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter sektor mitra">
            {data.categories.map((cat) => {
              const selected = cat === selectedCat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCat(cat)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-copper bg-copper-fill text-copper-on-fill shadow-sm"
                      : "border-rule bg-surface text-ink-secondary hover:border-copper hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-hidden rounded-plate border border-rule bg-surface shadow-plate">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {filtered.map((partner) => (
              <a
                key={`${partner.name}-${partner.logo}`}
                href={partner.href}
                target={partner.href.startsWith("http") ? "_blank" : undefined}
                rel={partner.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={`${partner.name} (buka situs resmi di tab baru)`}
                className="group relative flex min-h-[176px] flex-col justify-between border-r border-b border-rule bg-surface p-5 transition-colors duration-200 hover:bg-sunken focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-copper"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-ink-muted">
                  <span>{partner.shortCategory}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex h-20 items-center justify-center rounded-folio bg-white px-3 py-2">
                  {(() => {
                    const maxW = 168;
                    const maxH = 56;
                    const scale = Math.min(maxW / partner.width, maxH / partner.height, 1);
                    const dispW = Math.max(1, Math.round(partner.width * scale));
                    const dispH = Math.max(1, Math.round(partner.height * scale));
                    return (
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={dispW}
                        height={dispH}
                        sizes={`${dispW}px`}
                        style={{ width: `${dispW}px`, height: `${dispH}px` }}
                        className="object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    );
                  })()}
                </div>

                <span className="truncate font-display text-xs font-semibold text-ink transition-colors group-hover:text-copper sm:text-sm">
                  {partner.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
