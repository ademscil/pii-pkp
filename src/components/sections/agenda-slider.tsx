"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, MapPin, Award, ArrowUpRight } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import type { CmsDataMap } from "@/lib/cms-schema";

interface AgendaSliderProps {
  data: CmsDataMap["agenda"];
}

export function AgendaSlider({ data }: AgendaSliderProps) {
  const [selectedCategory, setSelectedCategory] = useState(data.categories[0] ?? "Semua");

  const filtered =
    selectedCategory === "Semua"
      ? data.items
      : data.items.filter((item) => item.category === selectedCategory);

  return (
    <section id="agenda" aria-labelledby="agenda-heading" className="bg-canvas py-20 sm:py-24">
      <div className="container space-y-10" data-reveal>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h2 id="agenda-heading" className="text-section font-display font-bold text-ink">
              {data.heading}
            </h2>
            <p className="text-base font-medium text-copper">{data.subheading}</p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori agenda">
            {data.categories.map((cat) => {
              const selected = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCategory(cat)}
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

        <ul className="space-y-5">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="grid gap-6 rounded-plate border border-rule bg-surface p-5 shadow-plate sm:p-6 md:grid-cols-[220px_1fr_auto] md:items-center"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-folio bg-sunken">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-full bg-copper-soft px-3 py-0.5 font-semibold text-copper">
                    {item.category}
                  </span>
                  <span className="rounded-full bg-sunken px-3 py-0.5 text-ink-secondary">
                    {item.mode}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-status-ok-soft px-3 py-0.5 text-status-ok font-medium">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.accreditationLabel}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                  {item.title}
                </h3>

                <div className="flex flex-col gap-1.5 text-xs text-ink-secondary sm:flex-row sm:flex-wrap sm:gap-x-5">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-ambertrust shrink-0" aria-hidden="true" />
                    {item.date}
                  </span>
                  <span className="inline-flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-ink-muted mt-0.5 shrink-0" aria-hidden="true" />
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-stretch">
                <a
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-copper-fill px-5 py-2 text-xs font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover whitespace-nowrap"
                >
                  <span>{data.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <CopyButton
                  value={`${item.title} — ${item.date} | ${item.location}`}
                  label="Salin detail"
                  copiedLabel="Disalin"
                  className="rounded-full"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
