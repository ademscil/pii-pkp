"use client";

import { useState, type FormEvent } from "react";
import { UserPlus, Trash2, Shield, ShieldCheck } from "lucide-react";
import type { UserRole } from "@/db/schema";

interface ManagedUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface UsersManagerProps {
  initialUsers: ManagedUser[];
  currentUserId: string;
}

export function UsersManager({ initialUsers, currentUserId }: UsersManagerProps) {
  const [users, setUsers] = useState<ManagedUser[]>(initialUsers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("EDITOR");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const handleCreate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/cms/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, password }),
      });
      const json = (await res.json()) as { user?: ManagedUser; error?: string };
      if (!res.ok || !json.user) {
        throw new Error(json.error ?? "Gagal menambah pengguna");
      }
      setUsers((prev) => [json.user!, ...prev]);
      setName("");
      setEmail("");
      setPassword("");
      setRole("EDITOR");
      setMessage({ type: "ok", text: `Akun ${json.user.email} berhasil dibuat.` });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Gagal membuat pengguna.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const toggleActive = async (target: ManagedUser) => {
    setMessage(null);
    const res = await fetch(`/api/cms/users/${target.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !target.isActive }),
    });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setMessage({ type: "err", text: json.error ?? "Gagal mengubah status" });
      return;
    }
    setUsers((prev) =>
      prev.map((u) => (u.id === target.id ? { ...u, isActive: !u.isActive } : u))
    );
  };

  const handleDelete = async (target: ManagedUser) => {
    if (!window.confirm(`Hapus akun "${target.email}"?`)) return;
    setMessage(null);
    const res = await fetch(`/api/cms/users/${target.id}`, { method: "DELETE" });
    const json = (await res.json()) as { error?: string };
    if (!res.ok) {
      setMessage({ type: "err", text: json.error ?? "Gagal menghapus akun" });
      return;
    }
    setUsers((prev) => prev.filter((u) => u.id !== target.id));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-plate border border-rule bg-surface p-6 shadow-plate space-y-1">
        <h1 className="font-display text-2xl font-bold text-ink">Manajemen Pengguna & RBAC</h1>
        <p className="text-sm text-ink-secondary">
          Khusus Superadmin. Kelola akun Superadmin (akses penuh) dan Editor (hanya konten & media).
        </p>
      </div>

      {message && (
        <div
          role={message.type === "err" ? "alert" : "status"}
          className={`rounded-folio border px-4 py-3 text-sm font-medium ${
            message.type === "ok"
              ? "border-status-ok bg-status-ok-soft text-status-ok"
              : "border-status-err bg-status-err-soft text-status-err"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Create User Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-plate border border-rule bg-surface p-6 shadow-plate space-y-4"
      >
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <UserPlus className="h-5 w-5 text-copper" aria-hidden="true" />
          <span>Tambah Pengguna Baru</span>
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-1.5">
            <label htmlFor="u-name" className="block text-xs font-semibold text-ink-secondary">
              Nama
            </label>
            <input
              id="u-name"
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Lengkap"
              className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas px-3 text-base text-ink focus:border-copper sm:text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="u-email" className="block text-xs font-semibold text-ink-secondary">
              Email
            </label>
            <input
              id="u-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="editor@piipkp.or.id"
              className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas px-3 text-base text-ink focus:border-copper sm:text-sm"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="u-role" className="block text-xs font-semibold text-ink-secondary">
              Role
            </label>
            <select
              id="u-role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas px-3 text-base text-ink focus:border-copper sm:text-sm"
            >
              <option value="EDITOR">EDITOR</option>
              <option value="SUPERADMIN">SUPERADMIN</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="u-pass" className="block text-xs font-semibold text-ink-secondary">
              Password (min 10 karakter)
            </label>
            <input
              id="u-pass"
              required
              minLength={10}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas px-3 text-base text-ink focus:border-copper sm:text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-copper-fill px-5 py-2 text-xs font-semibold text-copper-on-fill hover:bg-copper-hover disabled:opacity-60"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? "Membuat..." : "Buat Akun"}</span>
        </button>
      </form>

      {/* Desktop Table */}
      <div className="hidden overflow-hidden rounded-plate border border-rule bg-surface shadow-plate md:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-rule bg-sunken font-mono text-xs uppercase text-ink-muted">
              <th className="px-5 py-3.5 font-medium">Nama & Email</th>
              <th className="px-5 py-3.5 font-medium">Role</th>
              <th className="px-5 py-3.5 font-medium">Status</th>
              <th className="px-5 py-3.5 font-medium text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rule">
            {users.map((u) => {
              const isSelf = u.id === currentUserId;
              return (
                <tr key={u.id} className="hover:bg-sunken">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-ink">
                      {u.name} {isSelf && <span className="text-xs text-copper">(Anda)</span>}
                    </p>
                    <p className="font-mono text-xs text-ink-muted">{u.email}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs font-semibold ${
                        u.role === "SUPERADMIN"
                          ? "bg-ambertrust-soft text-ambertrust"
                          : "bg-copper-soft text-copper"
                      }`}
                    >
                      {u.role === "SUPERADMIN" ? (
                        <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        u.isActive
                          ? "bg-status-ok-soft text-status-ok"
                          : "bg-status-err-soft text-status-err"
                      }`}
                    >
                      {u.isActive ? "Aktif" : "Nonaktif"}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {!isSelf && (
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleActive(u)}
                          className="min-h-[38px] rounded-full border border-rule bg-canvas px-3 py-1.5 text-xs font-semibold text-ink hover:border-copper"
                        >
                          {u.isActive ? "Nonaktifkan" : "Aktifkan"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(u)}
                          aria-label={`Hapus ${u.email}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule text-status-err hover:bg-status-err-soft"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <ul className="space-y-3 md:hidden">
        {users.map((u) => {
          const isSelf = u.id === currentUserId;
          return (
            <li key={u.id} className="rounded-plate border border-rule bg-surface p-4 shadow-sm space-y-3">
              <div>
                <p className="font-semibold text-ink">
                  {u.name} {isSelf && <span className="text-xs text-copper">(Anda)</span>}
                </p>
                <p className="font-mono text-xs text-ink-muted">{u.email}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-copper-soft px-3 py-1 font-mono text-xs font-semibold text-copper">
                  {u.role}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    u.isActive ? "bg-status-ok-soft text-status-ok" : "bg-status-err-soft text-status-err"
                  }`}
                >
                  {u.isActive ? "Aktif" : "Nonaktif"}
                </span>
              </div>
              {!isSelf && (
                <div className="flex items-center gap-2 border-t border-rule pt-3">
                  <button
                    type="button"
                    onClick={() => toggleActive(u)}
                    className="min-h-[42px] flex-1 rounded-full border border-rule bg-canvas px-4 text-xs font-semibold text-ink"
                  >
                    {u.isActive ? "Nonaktifkan" : "Aktifkan"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(u)}
                    aria-label={`Hapus ${u.email}`}
                    className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-rule text-status-err"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
