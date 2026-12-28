import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getCmsSection } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const [about, meta] = await Promise.all([
    getCmsSection("about"),
    getCmsSection("pages_meta"),
  ]);
  return {
    title: meta.sejarahHeroTitle,
    description: about.historyLead,
  };
}

export default async function SejarahPage() {
  const [about, meta] = await Promise.all([
    getCmsSection("about"),
    getCmsSection("pages_meta"),
  ]);

  return (
    <div className="flex flex-col">
      <section className="relative border-b border-rule-stage bg-folio-dark py-16 text-slate-50 sm:py-20">
        <div className="pointer-events-none absolute inset-0 stage-grid opacity-70" aria-hidden="true" />
        <div className="relative container space-y-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold text-[#FB923C] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{meta.backToHomeLabel}</span>
          </Link>

          <h1 className="text-display font-display font-bold text-slate-50 max-w-4xl">
            {meta.sejarahHeroTitle}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {about.historyLead}
          </p>
        </div>
      </section>

      <section className="border-b border-rule bg-surface py-16 sm:py-20">
        <div className="container max-w-prose space-y-5 text-base leading-relaxed text-ink-secondary">
          {about.historyParagraphs.map((paragraph, idx) => (
            <p key={`hist-p-${idx}`}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-canvas drafting-grid py-16 sm:py-20">
        <div className="container space-y-10">
          <div className="border-b border-rule pb-6 space-y-2">
            <h2 className="text-section font-display font-bold text-ink">
              {about.timelineHeading}
            </h2>
            <p className="text-sm text-ink-secondary">{about.timelineSubtitle}</p>
          </div>

          <ol className="divide-y divide-rule border-t border-b border-rule">
            {about.timeline.map((item) => (
              <li
                key={`${item.period}-${item.title}`}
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
