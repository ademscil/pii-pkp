import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { StrukturDirectory } from "@/components/sections/struktur-directory";
import { getCmsSection } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getCmsSection("about");
  return {
    title: about.boardTitle,
    description: about.boardPeriodNote,
  };
}

export default async function StrukturPage() {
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
            {about.boardTitle}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {about.boardPeriodNote}
          </p>

          <div className="inline-flex items-center gap-2 border border-slate-700 bg-slate-800/50 px-3.5 py-2 font-mono text-xs text-slate-200">
            <ShieldCheck className="h-4 w-4 text-[#4ADE80] shrink-0" aria-hidden="true" />
            <span>{about.boardSkBadge}</span>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <div className="container max-w-5xl">
          <StrukturDirectory sections={about.boardSections} />
        </div>
      </section>
    </div>
  );
}
