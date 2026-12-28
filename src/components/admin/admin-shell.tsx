"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Globe,
  Menu as MenuIcon,
  X,
  LogOut,
  ExternalLink,
  ImageIcon,
  Users,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
  FileEdit,
  Sparkles,
  Award,
  Briefcase,
  BookOpen,
  Newspaper,
  Calendar,
  Building2,
  FileText,
  Settings,
  Compass,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { CMS_SECTION_META, type CmsSectionKey } from "@/lib/cms-schema";
import type { AuthUser } from "@/lib/auth";
import { cn } from "@/lib/utils";

const sectionIconMap: Record<CmsSectionKey, typeof FileEdit> = {
  site: Settings,
  navigation: Compass,
  hero: Sparkles,
  services: Award,
  programs: Briefcase,
  about: BookOpen,
  news: Newspaper,
  benefits: ShieldCheck,
  agenda: Calendar,
  partners: Building2,
  documents: FileText,
  pages_meta: Globe,
};

interface AdminShellProps {
  user: AuthUser;
  brandName: string;
  logoUrl: string;
  children: React.ReactNode;
}

export function AdminShell({ user, brandName, logoUrl, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (mobileOpen && !dialog.open) dialog.showModal();
    if (!mobileOpen && dialog.open) dialog.close();
  }, [mobileOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setMobileOpen(false);
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("click", onClick);
    };
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const getBreadcrumb = () => {
    if (pathname === "/admin") return "Ringkasan Dashboard";
    if (pathname === "/admin/media") return "Pustaka Media";
    if (pathname === "/admin/users") return "Pengguna & Role";
    if (pathname === "/admin/audit") return "Log Audit";
    const match = pathname.match(/^\/admin\/sections\/([^/]+)/);
    if (match) {
      const meta = CMS_SECTION_META.find((m) => m.key === match[1]);
      return meta ? `Editor · ${meta.title}` : "Editor Konten";
    }
    return "CMS Admin";
  };

  const renderNavLinks = (onNavigate?: () => void, isCompact = false) => (
    <div className="space-y-5">
      <div className="space-y-1">
        {!isCompact && (
          <p className="px-3 pb-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Utama
          </p>
        )}
        <Link
          href="/admin"
          onClick={onNavigate}
          aria-current={pathname === "/admin" ? "page" : undefined}
          className={cn(
            "flex min-h-[42px] items-center gap-3 rounded-folio px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/admin"
              ? "bg-copper-fill text-copper-on-fill shadow-sm"
              : "text-ink-secondary hover:bg-sunken hover:text-ink"
          )}
        >
          <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!isCompact && <span className="truncate">Ringkasan</span>}
        </Link>
        <Link
          href="/admin/media"
          onClick={onNavigate}
          aria-current={pathname === "/admin/media" ? "page" : undefined}
          className={cn(
            "flex min-h-[42px] items-center gap-3 rounded-folio px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/admin/media"
              ? "bg-copper-fill text-copper-on-fill shadow-sm"
              : "text-ink-secondary hover:bg-sunken hover:text-ink"
          )}
        >
          <ImageIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!isCompact && <span className="truncate">Pustaka Media</span>}
        </Link>
      </div>

      <div className="space-y-1">
        {!isCompact && (
          <p className="px-3 pb-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            Modul Konten (12)
          </p>
        )}
        {CMS_SECTION_META.map((sec) => {
          const href = `/admin/sections/${sec.key}`;
          const active = pathname === href;
          const Icon = sectionIconMap[sec.key];
          return (
            <Link
              key={sec.key}
              href={href}
              onClick={onNavigate}
              title={isCompact ? sec.title : undefined}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-[40px] items-center gap-3 rounded-folio px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-copper-soft font-semibold text-copper border-l-2 border-copper"
                  : "text-ink-secondary hover:bg-sunken hover:text-ink"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {!isCompact && <span className="truncate">{sec.title}</span>}
            </Link>
          );
        })}
      </div>

      {user.role === "SUPERADMIN" && (
        <div className="space-y-1 border-t border-rule pt-4">
          {!isCompact && (
            <p className="px-3 pb-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Sistem & Akses
            </p>
          )}
          <Link
            href="/admin/users"
            onClick={onNavigate}
            aria-current={pathname === "/admin/users" ? "page" : undefined}
            className={cn(
              "flex min-h-[42px] items-center gap-3 rounded-folio px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/admin/users"
                ? "bg-copper-fill text-copper-on-fill shadow-sm"
                : "text-ink-secondary hover:bg-sunken hover:text-ink"
            )}
          >
            <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCompact && <span className="truncate">Pengguna & RBAC</span>}
          </Link>
          <Link
            href="/admin/audit"
            onClick={onNavigate}
            aria-current={pathname === "/admin/audit" ? "page" : undefined}
            className={cn(
              "flex min-h-[42px] items-center gap-3 rounded-folio px-3 py-2 text-sm font-medium transition-colors",
              pathname === "/admin/audit"
                ? "bg-copper-fill text-copper-on-fill shadow-sm"
                : "text-ink-secondary hover:bg-sunken hover:text-ink"
            )}
          >
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!isCompact && <span className="truncate">Log Audit</span>}
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-canvas text-ink">
      {/* Desktop collapsible sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-rule bg-surface transition-[width] duration-200 lg:flex",
          collapsed ? "w-[74px]" : "w-[268px]"
        )}
      >
        <div className="flex h-[72px] items-center justify-between gap-2 border-b border-rule px-4">
          <Link href="/admin" className="flex items-center gap-2.5 overflow-hidden">
            <Image
              src={logoUrl}
              alt={brandName}
              width={376}
              height={536}
              className="h-9 w-auto shrink-0"
              style={{ aspectRatio: "376 / 536" }}
            />
            {!collapsed && (
              <div className="min-w-0 leading-tight">
                <span className="block truncate font-display text-sm font-bold text-ink">
                  {brandName}
                </span>
                <span className="block font-mono text-[11px] text-copper">
                  Full CMS
                </span>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed((p) => !p)}
            aria-label={collapsed ? "Perluas sidebar" : "Ciutkan sidebar"}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-folio border border-rule text-ink-secondary hover:border-copper hover:text-copper"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <nav
          aria-label="Navigasi CMS Admin"
          className="min-h-0 flex-1 overflow-y-auto px-3 py-5 [scrollbar-width:thin]"
        >
          {renderNavLinks(undefined, collapsed)}
        </nav>

        <div className="border-t border-rule p-3">
          {!collapsed && (
            <div className="mb-2 px-2">
              <p className="truncate text-xs font-semibold text-ink">{user.name}</p>
              <p className="truncate font-mono text-[11px] text-ink-muted">{user.role}</p>
            </div>
          )}
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-folio border border-rule bg-canvas px-3 py-2 text-xs font-semibold text-ink-secondary transition-colors hover:border-status-err hover:text-status-err"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{loggingOut ? "Keluar..." : "Keluar"}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between gap-3 border-b border-rule surface-frosted px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu CMS"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-folio border border-rule bg-canvas text-ink lg:hidden"
            >
              <MenuIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-bold text-ink sm:text-lg">
                {getBreadcrumb()}
              </p>
              <p className="hidden truncate font-mono text-[11px] text-ink-muted sm:block">
                {user.email} · {user.role}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="hidden min-h-[42px] items-center gap-1.5 rounded-full border border-rule bg-canvas px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-copper hover:text-copper sm:inline-flex"
            >
              <span>Lihat Portal</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Keluar dari CMS"
              className="inline-flex h-11 w-11 items-center justify-center rounded-folio border border-rule bg-canvas text-ink-secondary hover:border-status-err hover:text-status-err lg:hidden"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 pb-[max(6rem,env(safe-area-inset-bottom))] sm:p-6 lg:p-8 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Dock */}
      <nav
        aria-label="Dock navigasi cepat mobile"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-rule surface-frosted px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
      >
        <Link
          href="/admin"
          className={cn(
            "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-folio text-[11px] font-medium",
            pathname === "/admin" ? "text-copper" : "text-ink-muted"
          )}
        >
          <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
          <span>Home</span>
        </Link>
        <Link
          href="/admin/sections/news"
          className={cn(
            "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-folio text-[11px] font-medium",
            pathname.startsWith("/admin/sections/") ? "text-copper" : "text-ink-muted"
          )}
        >
          <FileEdit className="h-5 w-5" aria-hidden="true" />
          <span>Konten</span>
        </Link>
        <Link
          href="/admin/media"
          className={cn(
            "flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-folio text-[11px] font-medium",
            pathname === "/admin/media" ? "text-copper" : "text-ink-muted"
          )}
        >
          <ImageIcon className="h-5 w-5" aria-hidden="true" />
          <span>Media</span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-folio text-[11px] font-medium text-ink-muted"
        >
          <MenuIcon className="h-5 w-5" aria-hidden="true" />
          <span>Menu</span>
        </button>
      </nav>

      {/* Mobile Slide-Over Drawer */}
      <dialog ref={dialogRef} className="folio-dialog max-w-[320px] m-0 h-full max-h-none rounded-none border-y-0 border-l-0">
        <div className="flex h-full flex-col bg-surface">
          <div className="flex items-center justify-between border-b border-rule px-5 py-4">
            <span className="font-display text-base font-bold text-ink">{brandName} CMS</span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Tutup menu CMS"
              className="inline-flex h-11 w-11 items-center justify-center rounded-folio border border-rule text-ink"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
            {renderNavLinks(() => setMobileOpen(false), false)}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
