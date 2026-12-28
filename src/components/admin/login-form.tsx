"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, ArrowLeft, ShieldCheck, LogIn, UserPlus } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

interface LoginFormProps {
  needsSetup: boolean;
  brandName: string;
  logoUrl: string;
}

export function LoginForm({ needsSetup, brandName, logoUrl }: LoginFormProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const endpoint = needsSetup ? "/api/auth/setup" : "/api/auth/login";
      const payload = needsSetup ? { name, email, password } : { email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error ?? "Gagal memproses autentikasi.");
        setLoading(false);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Koneksi terputus. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.08fr_0.92fr]">
      {/* Left ambient civic navy showcase */}
      <div className="relative hidden flex-col justify-between overflow-hidden hero-ambient p-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 stage-dot-field opacity-65" aria-hidden="true" />
        <div className="relative flex items-center gap-3.5">
          <Image
            src={logoUrl}
            alt={`Logo ${brandName}`}
            width={376}
            height={536}
            priority
            className="h-12 w-auto"
            style={{ aspectRatio: "376 / 536" }}
          />
          <div>
            <span className="block font-display text-lg font-bold">{brandName}</span>
            <span className="block font-mono text-xs text-blue-200">
              Content Management System
            </span>
          </div>
        </div>

        <div className="relative space-y-5 max-w-lg">
          <h1 className="font-display text-4xl font-bold leading-tight text-white">
            Kelola seluruh konten portal dalam satu panel terpusat.
          </h1>
          <p className="text-base leading-relaxed text-blue-100/90">
            Perbarui teks hero, menu, sertifikasi, program kerja, sejarah, struktur pengurus,
            berita, agenda, mitra, arsip PDF, SEO, serta pustaka media secara langsung.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-white/[0.08] px-4 py-2 text-xs font-mono text-blue-100">
            <ShieldCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
            <span>RBAC Multi-Role · scrypt + HttpOnly Session</span>
          </div>
        </div>

        <p className="relative font-mono text-xs text-blue-200/75">
          Turso / libSQL + S3/R2 Storage · Automatic Local Fallback
        </p>
      </div>

      {/* Right form panel */}
      <div className="flex flex-col bg-canvas p-6 sm:p-10">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-copper"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Kembali ke Portal</span>
          </Link>
          <ThemeToggle />
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          <div className="rounded-plate border border-rule bg-surface p-7 shadow-plate sm:p-9 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 lg:hidden mb-4">
                <Image
                  src={logoUrl}
                  alt={`Logo ${brandName}`}
                  width={376}
                  height={536}
                  className="h-10 w-auto"
                  style={{ aspectRatio: "376 / 536" }}
                />
                <span className="font-display text-base font-bold text-ink">{brandName}</span>
              </div>

              <h2 className="font-display text-2xl font-bold text-ink">
                {needsSetup ? "Setup Superadmin Awal" : "Masuk ke CMS Admin"}
              </h2>
              <p className="text-sm text-ink-secondary">
                {needsSetup
                  ? "Belum ada akun di database. Buat akun Superadmin pertama Anda (password minimal 10 karakter)."
                  : "Gunakan akun Superadmin atau Editor yang terdaftar untuk mengelola konten situs."}
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-folio border border-status-err bg-status-err-soft px-4 py-3 text-sm font-medium text-status-err"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {needsSetup && (
                <div className="space-y-1.5">
                  <label htmlFor="setup-name" className="block text-sm font-medium text-ink">
                    Nama Lengkap
                  </label>
                  <input
                    id="setup-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Admin PII Pangkalpinang"
                    className="min-h-[46px] w-full rounded-folio border border-rule-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="login-email" className="block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@piipkp.or.id"
                  className="min-h-[46px] w-full rounded-folio border border-rule-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="login-password" className="block text-sm font-medium text-ink">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={needsSetup ? 10 : 1}
                    autoComplete={needsSetup ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={needsSetup ? "Minimal 10 karakter" : "Masukkan password"}
                    className="min-h-[46px] w-full rounded-folio border border-rule-strong bg-canvas pl-4 pr-12 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink-muted hover:text-ink"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-copper-fill px-6 py-3 text-sm font-semibold text-copper-on-fill shadow-plate transition-colors hover:bg-copper-hover disabled:opacity-60"
              >
                {needsSetup ? (
                  <>
                    <UserPlus className="h-4 w-4" aria-hidden="true" />
                    <span>{loading ? "Menyimpan..." : "Buat Akun Superadmin & Masuk"}</span>
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    <span>{loading ? "Memverifikasi..." : "Masuk ke CMS"}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
