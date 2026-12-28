"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";

interface AuditEntry {
  id: string;
  userEmail: string;
  action: string;
  target: string;
  summary: string;
  createdAt: string;
}

export function AuditViewer({ logs }: { logs: AuditEntry[] }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 15;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return logs;
    return logs.filter(
      (l) =>
        l.summary.toLowerCase().includes(q) ||
        l.userEmail.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.target.toLowerCase().includes(q)
    );
  }, [logs, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 rounded-plate border border-rule bg-surface p-6 shadow-plate sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Log Audit Aktivitas</h1>
          <p className="text-sm text-ink-secondary">
            Riwayat login, pembaruan modul CMS, unggahan media, dan manajemen akun.
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden="true" />
          <input
            id="audit-search"
            name="auditSearch"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Cari aktivitas..."
            className="min-h-[44px] w-full rounded-full border border-rule-strong bg-canvas pl-10 pr-4 text-base text-ink focus:border-copper sm:text-sm"
          />
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-plate border border-rule bg-surface shadow-plate md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-rule bg-sunken font-mono text-xs uppercase text-ink-muted">
              <th className="px-5 py-3.5 font-medium">Waktu</th>
              <th className="px-5 py-3.5 font-medium">Aksi</th>
              <th className="px-5 py-3.5 font-medium">Ringkasan</th>
              <th className="px-5 py-3.5 font-medium">Oleh</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {visible.map((log) => (
              <tr key={log.id}>
                <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-ink-muted tabular-nums">
                  {new Date(log.createdAt).toLocaleString("id-ID")}
                </td>
                <td className="whitespace-nowrap px-5 py-3.5">
                  <span className="rounded-full bg-copper-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-copper">
                    {log.action}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-ink">{log.summary}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-ink-secondary">{log.userEmail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <ul className="space-y-3 md:hidden">
        {visible.map((log) => (
          <li key={log.id} className="rounded-plate border border-rule bg-surface p-4 shadow-sm space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-copper-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-copper">
                {log.action}
              </span>
              <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                {new Date(log.createdAt).toLocaleString("id-ID")}
              </span>
            </div>
            <p className="text-sm font-medium text-ink">{log.summary}</p>
            <p className="font-mono text-xs text-ink-muted">{log.userEmail}</p>
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="min-h-[42px] rounded-full border border-rule bg-surface px-4 text-xs font-semibold text-ink disabled:opacity-40"
          >
            Sebelumnya
          </button>
          <span className="font-mono text-xs text-ink-muted tabular-nums">
            Halaman {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="min-h-[42px] rounded-full border border-rule bg-surface px-4 text-xs font-semibold text-ink disabled:opacity-40"
          >
            Berikutnya
          </button>
        </div>
      )}
    </div>
  );
}
