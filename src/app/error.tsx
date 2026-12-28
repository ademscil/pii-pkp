"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <section className="flex flex-1 items-center justify-center bg-canvas py-24">
      <div className="container max-w-xl text-center space-y-6 border border-status-err bg-surface p-10">
        <div className="inline-flex h-14 w-14 items-center justify-center border border-status-err bg-status-err-soft text-status-err mx-auto">
          <AlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          Terjadi Kendala Teknis
        </h1>
        <p className="text-sm leading-relaxed text-ink-secondary">
          Halaman ini mengalami kesalahan saat dimuat. Silakan coba muat ulang atau kembali ke
          beranda utama portal PII Pangkalpinang.
        </p>
        {error.digest && (
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            Ref: {error.digest}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-folio bg-copper-fill px-5 py-2.5 text-sm font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Coba Lagi</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center rounded-folio border border-rule-strong bg-canvas px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-copper"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    </section>
  );
}
