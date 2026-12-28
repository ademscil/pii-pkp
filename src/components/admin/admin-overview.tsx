"use client";

import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  ArrowRight,
  Database,
  HardDrive,
  FileEdit,
  ImageIcon,
  Users,
  ShieldCheck,
} from "lucide-react";
import { CMS_SECTION_META } from "@/lib/cms-schema";
import type { UserRole } from "@/db/schema";

interface AdminOverviewProps {
  userName: string;
  role: UserRole;
  dbDriver: string;
  storageDriver: string;
  stats: {
    inventory: Array<{ label: string; count: number }>;
    counts: {
      news: number;
      agenda: number;
      documents: number;
      partners: number;
      boardMembers: number;
      media: number;
      sections: number;
    };
    adminOnly?: {
      usersCount: number;
      recentAudits: Array<{
        id: string;
        userEmail: string;
        action: string;
        target: string;
        summary: string;
        createdAt: string;
      }>;
    };
  };
  metaMap: Record<string, { updatedBy: string; updatedAt: string }>;
}

export function AdminOverview({
  userName,
  role,
  dbDriver,
  storageDriver,
  stats,
  metaMap,
}: AdminOverviewProps) {
  const kpis = [
    { label: "Modul CMS Aktif", value: stats.counts.sections, href: "/admin/sections/site" },
    { label: "Artikel Warta", value: stats.counts.news, href: "/admin/sections/news" },
    { label: "Agenda & SKPK", value: stats.counts.agenda, href: "/admin/sections/agenda" },
    { label: "Dokumen Publik", value: stats.counts.documents, href: "/admin/sections/documents" },
    { label: "Mitra Industri", value: stats.counts.partners, href: "/admin/sections/partners" },
    { label: "Anggota Pengurus", value: stats.counts.boardMembers, href: "/admin/sections/about" },
    { label: "File Media", value: stats.counts.media, href: "/admin/media" },
  ];

  if (role === "SUPERADMIN" && stats.adminOnly) {
    kpis.push({
      label: "Pengguna CMS",
      value: stats.adminOnly.usersCount,
      href: "/admin/users",
    });
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Greeting Header */}
      <div className="flex flex-col gap-4 rounded-plate hero-ambient p-6 text-white shadow-plate sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold sm:text-3xl">
            Halo, {userName}
          </h1>
          <p className="max-w-xl text-sm text-blue-100/90">
            Seluruh 12 modul halaman publik tersambung langsung ke database. Setiap perubahan yang
            disimpan akan langsung tayang di portal.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 font-mono text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/25 bg-white/10 px-3.5 py-2 text-blue-50">
            <Database className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {dbDriver}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-300/25 bg-white/10 px-3.5 py-2 text-blue-50">
            <HardDrive className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {storageDriver}
          </span>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Link
            key={kpi.label}
            href={kpi.href}
            className="group rounded-plate border border-rule bg-surface p-5 shadow-plate transition-colors hover:border-copper"
          >
            <span className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              {kpi.label}
            </span>
            <span className="mt-2 block font-display text-3xl font-bold text-ink tabular-nums group-hover:text-copper">
              {kpi.value}
            </span>
          </Link>
        ))}
      </div>

      {/* Quick Actions + Chart */}
      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="rounded-plate border border-rule bg-surface p-6 shadow-plate space-y-4">
          <div className="flex items-center justify-between border-b border-rule pb-3">
            <h2 className="font-display text-lg font-bold text-ink">Inventaris Konten Portal</h2>
            <span className="font-mono text-xs text-ink-muted">Live DB</span>
          </div>
          <div
            className="h-[260px] w-full"
            role="region"
            aria-label="Grafik inventaris konten portal CMS"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.inventory} margin={{ top: 8, right: 8, left: -16, bottom: 4 }}>
                <CartesianGrid stroke="var(--border-hairline)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "var(--ink-secondary)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  axisLine={{ stroke: "var(--border-strong)" }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: "var(--ink-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--surface-elevated)",
                    border: "1px solid var(--border-hairline)",
                    borderRadius: "12px",
                    color: "var(--ink-primary)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" fill="var(--accent-primary-fill)" radius={[8, 8, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-plate border border-rule bg-surface p-6 shadow-plate space-y-4">
          <h2 className="border-b border-rule pb-3 font-display text-lg font-bold text-ink">
            Pintasan Cepat
          </h2>
          <div className="grid gap-2.5">
            <Link
              href="/admin/sections/hero"
              className="flex min-h-[48px] items-center justify-between rounded-folio border border-rule bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-copper hover:text-copper"
            >
              <span className="inline-flex items-center gap-2.5">
                <FileEdit className="h-4 w-4 text-copper" aria-hidden="true" />
                Edit Hero & Karakter
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/admin/sections/news"
              className="flex min-h-[48px] items-center justify-between rounded-folio border border-rule bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-copper hover:text-copper"
            >
              <span className="inline-flex items-center gap-2.5">
                <FileEdit className="h-4 w-4 text-copper" aria-hidden="true" />
                Tambah / Edit Berita
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/admin/media"
              className="flex min-h-[48px] items-center justify-between rounded-folio border border-rule bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-copper hover:text-copper"
            >
              <span className="inline-flex items-center gap-2.5">
                <ImageIcon className="h-4 w-4 text-copper" aria-hidden="true" />
                Unggah Media / PDF
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {role === "SUPERADMIN" && (
              <Link
                href="/admin/users"
                className="flex min-h-[48px] items-center justify-between rounded-folio border border-rule bg-canvas px-4 py-2.5 text-sm font-medium text-ink hover:border-copper hover:text-copper"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-copper" aria-hidden="true" />
                  Kelola Pengguna & Role
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* All 12 Editable Modules Grid */}
      <div className="space-y-4">
        <h2 className="font-display text-xl font-bold text-ink">
          Semua Modul Konten (100% Dapat Diedit)
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CMS_SECTION_META.map((sec) => {
            const meta = metaMap[sec.key];
            return (
              <Link
                key={sec.key}
                href={`/admin/sections/${sec.key}`}
                className="group flex flex-col justify-between gap-3 rounded-plate border border-rule bg-surface p-5 shadow-plate transition-colors hover:border-copper"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink group-hover:text-copper">
                      {sec.title}
                    </h3>
                    <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-copper" aria-hidden="true" />
                  </div>
                  <p className="text-xs leading-relaxed text-ink-secondary">{sec.description}</p>
                </div>
                {meta && (
                  <p className="border-t border-rule pt-2.5 font-mono text-[11px] text-ink-muted truncate">
                    Diperbarui: {meta.updatedBy}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Audit Log Preview — strictly SUPERADMIN only (never leaked into EDITOR DOM) */}
      {role === "SUPERADMIN" && stats.adminOnly && (
        <div className="rounded-plate border border-rule bg-surface p-6 shadow-plate space-y-4">
          <div className="flex items-center justify-between border-b border-rule pb-3">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <ShieldCheck className="h-5 w-5 text-copper" aria-hidden="true" />
              <span>Aktivitas Terbaru</span>
            </h2>
            <Link href="/admin/audit" className="text-xs font-semibold text-copper hover:underline">
              Lihat Semua →
            </Link>
          </div>

          {stats.adminOnly.recentAudits.length === 0 ? (
            <p className="text-sm text-ink-muted">Belum ada catatan aktivitas.</p>
          ) : (
            <ul className="divide-y divide-rule">
              {stats.adminOnly.recentAudits.map((log) => (
                <li
                  key={log.id}
                  className="flex flex-col gap-1 py-3 text-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <span className="font-semibold text-ink">{log.summary}</span>
                    <span className="ml-2 font-mono text-xs text-ink-muted">{log.userEmail}</span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                    {new Date(log.createdAt).toLocaleString("id-ID")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
