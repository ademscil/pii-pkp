"use client";

import { useState } from "react";
import { Download, Search, ShieldCheck, Eye, ExternalLink } from "lucide-react";
import {
  DocumentPreviewModal,
  type PreviewableDocument,
} from "@/components/ui/document-preview-modal";

const documentList: PreviewableDocument[] = [
  {
    id: "sk-organisasi",
    title: "Surat Keterangan Organisasi PII Cabang Pangkalpinang",
    category: "Legalitas",
    description:
      "Dokumen legalitas formal cabang mengenai pengesahan kepengurusan dan penetapan nama domain resmi piipkp.or.id.",
    filesize: "92 KB · PDF",
    updatedAt: "Dokumen Resmi Cabang",
    href: "/documents/surat-keterangan-organisasi-pii-pkp.pdf",
    isOfficialVerified: true,
  },
  {
    id: "uu-11-2014",
    title: "Undang-Undang RI Nomor 11 Tahun 2014 tentang Keinsinyuran",
    category: "Legalitas",
    description:
      "Rujukan yuridis primer mengenai penyelenggaraan keinsinyuran, registrasi keinsinyuran, syarat STRI, dewan insinyur, dan standar layanan profesi.",
    filesize: "Portal JDIH BPK",
    updatedAt: "Dokumen Negara",
    href: "https://peraturan.bpk.go.id/Details/38580/uu-no-11-tahun-2014",
    isOfficialVerified: true,
  },
  {
    id: "pp-25-2019",
    title: "Peraturan Pemerintah RI Nomor 25 Tahun 2019",
    category: "Legalitas",
    description:
      "Peraturan pelaksanaan UU Keinsinyuran mengenai registrasi insinyur, Program Profesi Insinyur, dan Pengembangan Keprofesian Berkelanjutan (PKB).",
    filesize: "Portal JDIH BPK",
    updatedAt: "Dokumen Negara",
    href: "https://peraturan.bpk.go.id/Details/107056/pp-no-25-tahun-2019",
    isOfficialVerified: true,
  },
  {
    id: "panduan-faip",
    title: "Panduan Sertifikasi Insinyur Profesional & Formulir FAIP",
    category: "Formulir",
    description:
      "Pedoman resmi tata cara pengisian Formulir Aplikasi Insinyur Profesional (FAIP) untuk penilaian Insinyur Profesional (IPP/IPM/IPU) PII Pusat.",
    filesize: "Portal PII Pusat",
    updatedAt: "PII Pusat",
    href: "https://www.pii.or.id/layanan/sertifikasi",
    isOfficialVerified: true,
  },
];

export function DocumentsSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Semua");
  const [previewDoc, setPreviewDoc] = useState<PreviewableDocument | null>(null);

  const filteredDocs = documentList.filter((doc) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      doc.title.toLowerCase().includes(q) || doc.description.toLowerCase().includes(q);
    const matchesCategory = selectedFilter === "Semua" || doc.category === selectedFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <section
      id="dokumen"
      aria-labelledby="dokumen-heading"
      className="bg-canvas py-20 sm:py-24"
    >
      <div className="container space-y-10" data-reveal>
        <div className="flex flex-col gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <h2 id="dokumen-heading" className="text-section font-display font-bold text-ink">
              Arsip Regulasi & Dokumen Publik
            </h2>
            <p className="text-base font-medium text-copper">
              Landasan hukum keinsinyuran, SK organisasi, dan panduan pengisian FAIP.
            </p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Pratinjau langsung berkas PDF resmi cabang atau buka rujukan perundang-undangan melalui
            portal JDIH BPK dan Pengurus Pusat PII.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="search-docs"
              name="searchDocs"
              type="search"
              aria-label="Cari dokumen resmi"
              placeholder="Cari dokumen (mis. Legalitas, UU, FAIP)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-surface pl-10 pr-4 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori dokumen">
            {["Semua", "Legalitas", "Formulir"].map((cat) => {
              const selected = selectedFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedFilter(cat)}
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

        {/* Documents Hairline Ledger */}
        {filteredDocs.length === 0 ? (
          <div className="border border-rule bg-surface p-10 text-center text-sm text-ink-muted">
            Tidak ditemukan dokumen yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <ul className="divide-y divide-rule border-t border-b border-rule">
            {filteredDocs.map((doc) => {
              const isPdf = doc.href.endsWith(".pdf");
              return (
                <li
                  key={doc.id}
                  className="grid gap-5 py-6 md:grid-cols-[1fr_auto] md:items-center"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="border border-rule-strong bg-surface px-2 py-0.5 font-semibold text-ink">
                        {doc.category}
                      </span>
                      {doc.isOfficialVerified && (
                        <span className="inline-flex items-center gap-1 text-status-ok font-medium">
                          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                          Terverifikasi
                        </span>
                      )}
                      <span className="text-ink-muted tabular-nums">{doc.filesize}</span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-ink">{doc.title}</h3>
                    <p className="max-w-prose text-sm leading-relaxed text-ink-secondary">
                      {doc.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(doc)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-folio border border-rule-strong bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-copper hover:text-copper"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pratinjau</span>
                    </button>
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-folio bg-copper-fill px-4 py-2 text-xs font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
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
