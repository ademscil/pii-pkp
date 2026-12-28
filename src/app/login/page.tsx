import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { db, ensureSchema, isDbConfiguredForRuntime } from "@/db/client";
import { users } from "@/db/schema";
import { ensureInitialAdmin, getCurrentUser } from "@/lib/auth";
import { getCmsSection } from "@/lib/cms-service";
import { LoginForm } from "@/components/admin/login-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login CMS Admin",
  description: "Masuk ke workspace CMS PII Cabang Kota Pangkalpinang.",
};

export default async function LoginPage() {
  const site = await getCmsSection("site");

  if (!isDbConfiguredForRuntime()) {
    return (
      <main className="flex min-h-screen w-full items-center justify-center hero-ambient p-4 sm:p-6 text-white">
        <div className="w-full max-w-xl rounded-plate border border-blue-300/20 bg-surface p-8 text-ink shadow-lift space-y-6">
          <div className="flex items-center gap-3">
            <Image
              src={site.logoUrl}
              alt={site.brandName}
              width={376}
              height={536}
              className="h-11 w-auto shrink-0"
              style={{ aspectRatio: "376 / 536" }}
            />
            <div>
              <h1 className="font-display text-xl font-bold text-ink">
                Konfigurasi Database Diperlukan
              </h1>
              <p className="font-mono text-xs text-ink-muted">{site.brandName} · Full CMS</p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-ink-secondary">
            Portal publik berjalan normal dengan data default. Untuk mengaktifkan login dan
            penyimpanan CMS permanen di hosting serverless (Netlify), tambahkan environment
            variables berikut lalu lakukan redeploy:
          </p>

          <div className="rounded-folio border border-rule bg-sunken p-4 font-mono text-xs text-ink space-y-1.5">
            <p className="font-semibold text-copper">Wajib (Database Turso / libSQL Cloud):</p>
            <p>TURSO_DATABASE_URL=libsql://nama-db.turso.io</p>
            <p>TURSO_AUTH_TOKEN=token-dari-turso</p>
            <p className="pt-2 font-semibold text-copper">Opsional (Upload Media S3 / R2 / MinIO):</p>
            <p>S3_BUCKET=nama-bucket</p>
            <p>S3_ACCESS_KEY_ID=...</p>
            <p>S3_SECRET_ACCESS_KEY=...</p>
            <p>S3_PUBLIC_BASE_URL=https://cdn.domain-anda.com</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-copper-fill px-5 py-2 text-sm font-semibold text-copper-on-fill hover:bg-copper-hover"
            >
              Kembali ke Portal Publik
            </Link>
            <span className="font-mono text-xs text-ink-muted">Lihat juga .env.example</span>
          </div>
        </div>
      </main>
    );
  }

  const currentUser = await getCurrentUser();
  if (currentUser) {
    redirect("/admin");
  }

  try {
    await ensureInitialAdmin();
    await ensureSchema();
    const existingUsers = await db.select({ id: users.id }).from(users).limit(1);

    return (
      <LoginForm
        needsSetup={existingUsers.length === 0}
        brandName={site.brandName}
        logoUrl={site.logoUrl}
      />
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal terhubung ke database CMS.";
    return (
      <main className="flex min-h-screen w-full items-center justify-center hero-ambient p-4 sm:p-6 text-white">
        <div className="w-full max-w-lg rounded-plate border border-status-err bg-surface p-8 text-ink shadow-lift space-y-4">
          <h1 className="font-display text-xl font-bold text-ink">
            Koneksi Database CMS Bermasalah
          </h1>
          <p className="text-sm text-ink-secondary">
            Periksa nilai <code className="font-mono text-xs">TURSO_DATABASE_URL</code> dan{" "}
            <code className="font-mono text-xs">TURSO_AUTH_TOKEN</code> di dashboard hosting Anda.
          </p>
          <p className="rounded-folio bg-status-err-soft px-4 py-3 font-mono text-xs text-status-err break-words">
            {message}
          </p>
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-copper-fill px-5 py-2 text-sm font-semibold text-copper-on-fill hover:bg-copper-hover"
          >
            Kembali ke Portal Publik
          </Link>
        </div>
      </main>
    );
  }
}
