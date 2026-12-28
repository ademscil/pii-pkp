"use client";

import { useState } from "react";
import { Download, Search, ShieldCheck, Eye, ExternalLink } from "lucide-react";
import {
  DocumentPreviewModal,
  type PreviewableDocument,
} from "@/components/ui/document-preview-modal";
import type { CmsDataMap } from "@/lib/cms-schema";

interface DocumentsSectionProps {
  data: CmsDataMap["documents"];
}

export function DocumentsSection({ data }: DocumentsSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState(data.categories[0] ?? "Semua");
  const [previewDoc, setPreviewDoc] = useState<PreviewableDocument | null>(null);

  const filteredDocs = data.items.filter((doc) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      doc.title.toLowerCase().includes(q) || doc.description.toLowerCase().includes(q);
    const matchesCategory = selectedFilter === "Semua" || doc.category === selectedFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="dokumen" aria-labelledby="dokumen-heading" className="bg-surface py-20 sm:py-24">
      <div className="container space-y-10" data-reveal>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="space-y-3">
            <h2 id="dokumen-heading" className="text-section font-display font-bold text-ink">
              {data.heading}
            </h2>
            <p className="text-base font-medium text-copper">{data.subheading}</p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {data.description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="search-docs"
              name="searchDocs"
              type="search"
              aria-label="Cari dokumen resmi"
              placeholder={data.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[46px] w-full rounded-full border border-rule-strong bg-canvas pl-11 pr-4 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori dokumen">
            {data.categories.map((cat) => {
              const selected = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedFilter(cat)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    selected
                      ? "border-copper bg-copper-fill text-copper-on-fill shadow-sm"
                      : "border-rule bg-canvas text-ink-secondary hover:border-copper hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="rounded-plate border border-rule bg-canvas p-10 text-center text-sm text-ink-muted">
            Tidak ditemukan dokumen yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {filteredDocs.map((doc) => {
              const isPdf = doc.href.toLowerCase().endsWith(".pdf");
              return (
                <li
                  key={doc.id}
                  className="flex flex-col justify-between gap-5 rounded-plate border border-rule bg-canvas p-6 shadow-plate"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="rounded-full bg-copper-soft px-3 py-0.5 font-semibold text-copper">
                        {doc.category}
                      </span>
                      {doc.isOfficialVerified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-status-ok-soft px-3 py-0.5 text-status-ok font-medium">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Terverifikasi
                        </span>
                      )}
                      <span className="text-ink-muted tabular-nums">{doc.filesize}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-ink">{doc.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-secondary">{doc.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
                    <span className="font-mono text-xs text-ink-muted">{doc.updatedAt}</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPreviewDoc(doc)}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rule-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pratinjau</span>
                      </button>
                      <a
                        href={doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-copper-fill px-4 py-2 text-xs font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
                      >
                        {isPdf ? (
                          <>
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Unduh PDF</span>
                          </>
                        ) : (
                          <>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Buka Portal</span>
                          </>
                        )}
                      </a>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <DocumentPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
    </section>
  );
}
