"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, User } from "lucide-react";
import { news } from "@/data/site-content";

const categories = ["Semua", "Kajian Teknis", "Organisasi"];

export function NewsGrid() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filtered =
    selectedCategory === "Semua"
      ? news
      : news.filter((item) => item.category === selectedCategory);

  const featured = filtered[0] ?? news[0];
  const secondary =
    selectedCategory === "Semua"
      ? filtered.slice(1)
      : filtered.length > 1
        ? filtered.slice(1)
        : news.filter((item) => item.id !== featured.id);

  return (
    <section
      id="berita"
      aria-labelledby="berita-heading"
      className="border-b border-rule bg-surface py-20 sm:py-24"
    >
      <div className="container space-y-10" data-reveal>
        {/* Header */}
        <div className="flex flex-col gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h2 id="berita-heading" className="text-section font-display font-bold text-ink">
              Warta Keteknikan & Rilis Cabang
            </h2>
            <p className="text-base font-medium text-copper">
              Publikasi resmi kegiatan, koordinasi wilayah, dan kajian infrastruktur daerah.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter kategori warta"
          >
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
                      : "border-rule bg-canvas text-ink-secondary hover:border-copper hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swiss Editorial Asymmetric Split */}
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <article className="group flex flex-col justify-between space-y-5">
            <div className="space-y-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden border border-rule bg-sunken">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-ink-muted">
                <span className="border border-rule-strong px-2 py-0.5 font-semibold text-ink">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <Calendar className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
                  {featured.date}
                </span>
                {featured.author && (
                  <span className="inline-flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.author}
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl font-bold leading-snug text-ink transition-colors group-hover:text-copper sm:text-3xl">
                {featured.title}
              </h3>

              <p className="max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
                {featured.excerpt}
              </p>
            </div>

            <div className="border-t border-rule pt-4">
              <a
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-copper underline-offset-4 hover:underline"
              >
                <span>Baca Selengkapnya di Instagram Resmi</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>

          <div className="flex flex-col divide-y divide-rule border-t border-b border-rule lg:border-l lg:border-t-0 lg:pl-8 lg:divide-y">
            {secondary.map((item) => (
              <article key={item.id} className="group flex flex-col gap-4 py-6 first:pt-0">
                <div className="grid grid-cols-[120px_1fr] gap-4 sm:grid-cols-[152px_1fr]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden border border-rule bg-sunken">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-ink-muted">
                      <span className="font-semibold text-copper">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.date}</span>
                    </div>
                    <h4 className="font-display text-base font-bold leading-snug text-ink transition-colors group-hover:text-copper">
                      {item.title}
                    </h4>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-ink-secondary line-clamp-2">
                  {item.excerpt}
                </p>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 self-start font-mono text-xs font-semibold text-copper hover:underline"
                >
                  <span>Lihat Publikasi</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
