"use client";

import { useState } from "react";
import Image from "next/image";
import { Calendar, MapPin, Award, ArrowUpRight } from "lucide-react";
import { agenda } from "@/data/site-content";
import { CopyButton } from "@/components/ui/copy-button";

const categories = ["Semua", "Webinar", "Musyawarah", "Sidang Profesi"];

export function AgendaSlider() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? agenda
      : agenda.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="agenda"
      aria-labelledby="agenda-heading"
      className="border-b border-rule bg-canvas py-20 sm:py-24"
    >
      <div className="container space-y-10" data-reveal>
        <div className="flex flex-col gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h2 id="agenda-heading" className="text-section font-display font-bold text-ink">
              Agenda Resmi & Kredit SKPK
            </h2>
            <p className="text-base font-medium text-copper">
              Webinar teknis, koordinasi wilayah, dan kegiatan kelembagaan PII.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori agenda">
            {categories.map((cat) => {
              const selected = cat === selectedCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[44px] rounded-folio border px-4 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-copper bg-copper-fill text-copper-on-fill"
                      : "border-rule bg-surface text-ink-secondary hover:border-copper hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Architectural Schedule Ledger (Distinct from News & Cards) */}
        <ul className="divide-y divide-rule border-t border-b border-rule">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="grid gap-6 py-8 md:grid-cols-[200px_1fr_auto] md:items-center"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-rule bg-sunken">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 220px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
                  <span className="border border-rule-strong bg-surface px-2 py-0.5 font-semibold text-ink">
                    {item.category}
                  </span>
                  <span className="border border-rule px-2 py-0.5 text-ink-secondary">
                    {item.mode}
                  </span>
                  <span className="inline-flex items-center gap-1 text-status-ok font-medium">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    SKPK Terakreditasi
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                  {item.title}
                </h3>

                <div className="flex flex-col gap-1.5 text-xs text-ink-secondary sm:flex-row sm:flex-wrap sm:gap-x-5">
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Calendar className="h-3.5 w-3.5 text-copper shrink-0" aria-hidden="true" />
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
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-folio bg-copper-fill px-4 py-2 text-xs font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover whitespace-nowrap"
                >
                  <span>Info & RSVP</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <CopyButton
                  value={`${item.title} — ${item.date} | ${item.location}`}
                  label="Salin detail"
                  copiedLabel="Disalin"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
