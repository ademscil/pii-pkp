"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { partners } from "@/data/site-content";

const categories = ["Semua", "BUMN & Industri", "Perguruan Tinggi", "Asosiasi & Rekanan"];

const categoryMap: Record<string, string> = {
  "PT Timah Tbk": "BUMN & Industri",
  "PT Pindad": "BUMN & Industri",
  Pelindo: "BUMN & Industri",
  Tripatra: "BUMN & Industri",
  "Cirebon Power": "BUMN & Industri",
  "PT DQC": "BUMN & Industri",
  "Green Corridor Group": "BUMN & Industri",
  Nginovasi: "BUMN & Industri",
  "PT Jaya Konstruksi": "BUMN & Industri",
  "Universitas Bangka Belitung": "Perguruan Tinggi",
  "Polman Babel": "Perguruan Tinggi",
  "Karya Teknologi Abadi": "Asosiasi & Rekanan",
};

const shortCategoryMap: Record<string, string> = {
  "BUMN & Industri": "Industri",
  "Perguruan Tinggi": "Akademisi",
  "Asosiasi & Rekanan": "Rekanan",
};

const logoDimensions: Record<string, { w: number; h: number }> = {
  "PT Pindad": { w: 112, h: 83 },
  "Karya Teknologi Abadi": { w: 225, h: 221 },
  "Universitas Bangka Belitung": { w: 176, h: 200 },
  Tripatra: { w: 293, h: 180 },
  "PT Timah Tbk": { w: 434, h: 116 },
  "PT Jaya Konstruksi": { w: 273, h: 91 },
  Pelindo: { w: 380, h: 110 },
  "Cirebon Power": { w: 306, h: 142 },
  "Green Corridor Group": { w: 198, h: 208 },
  Nginovasi: { w: 418, h: 115 },
  "PT DQC": { w: 215, h: 215 },
  "Polman Babel": { w: 200, h: 60 },
};

export function PartnersGrid() {
  const [selectedCat, setSelectedCat] = useState("Semua");

  const filtered =
    selectedCat === "Semua"
      ? partners
      : partners.filter((p) => (categoryMap[p.name] ?? "BUMN & Industri") === selectedCat);

  return (
    <section
      id="mitra"
      aria-labelledby="mitra-heading"
      className="border-b border-rule bg-surface py-20 sm:py-24"
    >
      <div className="container space-y-10" data-reveal>
        <div className="flex flex-col gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h2 id="mitra-heading" className="text-section font-display font-bold text-ink">
              Jejaring Mitra & Kolaborasi Industri
            </h2>
            <p className="text-base font-medium text-copper">
              BUMN, perguruan tinggi teknik, dan perusahaan konstruksi yang bermitra dengan PII.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter sektor mitra">
            {categories.map((cat) => {
              const selected = cat === selectedCat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCat(cat)}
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

        {/* Seamless single-layer architectural white showcase sheet (zero nested boxes) */}
        <div className="grid grid-cols-2 border border-slate-200 bg-white divide-slate-200 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((partner) => {
            const fullCat = categoryMap[partner.name] ?? "BUMN & Industri";
            const shortCat = shortCategoryMap[fullCat] ?? "Mitra";
            const dims = logoDimensions[partner.name] ?? { w: 240, h: 120 };

            return (
              <a
                key={partner.name}
                href={partner.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${partner.name} (buka situs resmi di tab baru)`}
                className="group relative flex min-h-[176px] flex-col justify-between border-r border-b border-slate-200 bg-white p-5 transition-colors duration-200 hover:bg-slate-50 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C2410C]"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-500">
                  <span>{shortCat}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C2410C]"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex h-20 items-center justify-center py-2">
                  <Image
                    src={partner.logo}
                    alt={partner.name}
                    width={dims.w}
                    height={dims.h}
                    sizes="(max-width: 640px) 150px, 180px"
                    className="max-h-14 w-auto max-w-[168px] object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="truncate font-display text-xs font-semibold text-slate-800 transition-colors group-hover:text-[#C2410C] sm:text-sm">
                  {partner.name}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
