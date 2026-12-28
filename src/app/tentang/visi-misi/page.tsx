import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Target, Compass, CheckCircle2 } from "lucide-react";
import { getCmsSection } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const meta = await getCmsSection("pages_meta");
  return {
    title: meta.visiMisiHeroTitle,
    description: meta.visiMisiHeroSubtitle,
  };
}

export default async function VisiMisiPage() {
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
            {meta.visiMisiHeroTitle}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {meta.visiMisiHeroSubtitle}
          </p>
        </div>
      </section>

      <section className="border-b border-rule bg-surface py-16 sm:py-20">
        <div className="container max-w-4xl">
          <div className="border border-rule-strong bg-canvas p-8 sm:p-10 survey-ticks space-y-4">
            <h2 className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-copper">
              <Target className="h-4 w-4" aria-hidden="true" />
              <span>{about.visionTitle}</span>
            </h2>
            <p className="font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
              &ldquo;{about.visionText}&rdquo;
            </p>
          </div>
        </div>
      </section>

      <section className="bg-canvas drafting-grid py-16 sm:py-20">
        <div className="container max-w-4xl space-y-12">
          <div className="space-y-6">
            <h2 className="flex items-center gap-2.5 text-section font-display font-bold text-ink">
              <Compass className="h-6 w-6 text-copper" aria-hidden="true" />
              <span>{about.missionsHeading}</span>
            </h2>

            <ol className="grid divide-y divide-rule border-t border-b border-rule md:grid-cols-3 md:divide-x md:divide-y-0">
              {about.missions.map((mission, idx) => (
                <li
                  key={`${idx}-${mission}`}
                  className="py-6 md:px-6 md:first:pl-0 md:last:pr-0 space-y-3"
                >
                  <span className="font-mono text-sm font-semibold text-copper tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-ink sm:text-base">{mission}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-start gap-4 border border-rule bg-surface p-6">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-status-ok" aria-hidden="true" />
            <div className="space-y-1.5">
              <h3 className="font-display text-base font-bold text-ink">
                {about.ethicsHeading}
              </h3>
              <p className="max-w-prose text-sm leading-relaxed text-ink-secondary">
                {about.ethicsBody}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
