import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { aboutContent } from "@/data/site-content";

const { history } = aboutContent;

export const metadata: Metadata = {
  title: "Landasan Sejarah & Kelembagaan PII",
  description:
    "Sejarah Persatuan Insinyur Indonesia (PII), landasan hukum UU No. 11 Tahun 2014, dan dedikasi Pengurus Cabang Kota Pangkalpinang Periode 2024–2027.",
};

export default function SejarahPage() {
  return (
    <div className="flex flex-col">
      {/* Stage Banner */}
      <section className="relative border-b border-rule-stage bg-folio-dark py-16 text-slate-50 sm:py-20">
        <div className="pointer-events-none absolute inset-0 stage-grid opacity-70" aria-hidden="true" />
        <div className="relative container space-y-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#FB923C] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>

          <h1 className="text-display font-display font-bold text-slate-50 max-w-4xl">
            Landasan Sejarah & Kelembagaan PII
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {history.lead}
          </p>
        </div>
      </section>

      {/* Narrative Prose */}
      <section className="border-b border-rule bg-surface py-16 sm:py-20">
        <div className="container max-w-prose space-y-5 text-base leading-relaxed text-ink-secondary">
          {history.paragraphs.map((paragraph, idx) => (
            <p key={`hist-p-${idx}`}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Historical Milestones Ledger */}
      <section className="bg-canvas drafting-grid py-16 sm:py-20">
        <div className="container space-y-10">
          <div className="border-b border-rule pb-6 space-y-2">
            <h2 className="text-section font-display font-bold text-ink">
              Tonggak Sejarah & Landasan Hukum
            </h2>
            <p className="text-sm text-ink-secondary">
              Perkembangan legalitas dan kelembagaan keinsinyuran dari pendirian PII nasional hingga kepengurusan cabang 2024–2027.
            </p>
          </div>

          <ol className="divide-y divide-rule border-t border-b border-rule">
            {history.timeline.map((item) => (
              <li
                key={item.period}
                className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:items-start"
              >
                <div className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-copper tabular-nums">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{item.period}</span>
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-xl font-bold text-ink">{item.title}</h3>
                  <p className="max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
