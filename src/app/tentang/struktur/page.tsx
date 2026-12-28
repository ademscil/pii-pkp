import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { aboutContent } from "@/data/site-content";
import { StrukturDirectory } from "@/components/sections/struktur-directory";

const { board } = aboutContent;

export const metadata: Metadata = {
  title: "Struktur Pengurus Cabang 2024–2027",
  description:
    "Susunan kepengurusan definitif Persatuan Insinyur Indonesia Cabang Pangkalpinang berdasarkan SK Pengurus Pusat PII.",
};

export default function StrukturPage() {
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
            <span>Kembali ke Beranda</span>
          </Link>

          <h1 className="text-display font-display font-bold text-slate-50 max-w-4xl">
            {board.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Masa Bakti 2024–2027 — Susunan pengurus cabang yang membawahi pembinaan anggota,
            penegakan etika profesi, dan kerja sama teknis di Kota Pangkalpinang.
          </p>

          <div className="inline-flex items-center gap-2 border border-slate-700 bg-slate-800/50 px-3.5 py-2 font-mono text-xs text-slate-200">
            <ShieldCheck className="h-4 w-4 text-[#4ADE80] shrink-0" aria-hidden="true" />
            <span>Ditetapkan melalui SK Resmi Pengurus Pusat PII</span>
          </div>
        </div>
      </section>

      <section className="bg-canvas py-16 sm:py-20">
        <div className="container max-w-5xl">
          <StrukturDirectory />
        </div>
      </section>
    </div>
  );
}
