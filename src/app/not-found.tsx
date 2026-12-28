import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { getCmsSection } from "@/lib/cms-service";

export const dynamic = "force-dynamic";

export default async function NotFound() {
  const meta = await getCmsSection("pages_meta");

  return (
    <section className="flex flex-1 items-center justify-center bg-canvas soft-dot-field py-24">
      <div className="container max-w-xl text-center space-y-6 rounded-plate border border-rule bg-surface p-10 shadow-plate">
        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-copper-soft text-copper mx-auto">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="font-mono text-sm font-semibold text-copper tabular-nums">
          {meta.notFoundCode}
        </p>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          {meta.notFoundTitle}
        </h1>
        <p className="text-sm leading-relaxed text-ink-secondary">
          {meta.notFoundDescription}
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-folio bg-copper-fill px-6 py-3 text-sm font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{meta.backToHomeLabel}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
