import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-canvas drafting-grid py-24">
      <div className="container max-w-xl text-center space-y-6 border border-rule-strong bg-surface p-10 survey-ticks">
        <div className="inline-flex h-14 w-14 items-center justify-center border border-copper text-copper mx-auto">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="font-mono text-sm font-semibold text-copper tabular-nums">
          KOORDINAT 404
        </p>
        <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-sm leading-relaxed text-ink-secondary">
          Tautan yang Anda tuju mungkin telah dipindahkan atau tidak tersedia di portal resmi PII
          Cabang Pangkalpinang.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-folio bg-copper-fill px-6 py-3 text-sm font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
