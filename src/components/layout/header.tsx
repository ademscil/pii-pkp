"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";
import type { CmsDataMap } from "@/lib/cms-schema";

interface HeaderProps {
  site: CmsDataMap["site"];
  navigation: CmsDataMap["navigation"];
}

export function Header({ site, navigation }: HeaderProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(
    navigation.items.find((i) => i.children?.length)?.label ?? null
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const drawerRef = useRef<HTMLDialogElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && drawer.open) {
          drawer.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports?.("animation-timeline", "scroll()");

    const onScrollFallback = () => {
      const width = sheet.offsetWidth || 1;
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
      drawer.style.setProperty("--drawer-backdrop", String(ratio));
    };

    if (!supportsScrollTimeline) {
      scroller.addEventListener("scroll", onScrollFallback, { passive: true });
    }

    const onDialogClick = (e: MouseEvent) => {
      if (!sheet.contains(e.target as Node)) {
        closeDrawer();
      }
    };

    const onCancel = (e: Event) => {
      if (e.cancelable) {
        e.preventDefault();
        closeDrawer();
      }
    };

    const onDrawerKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawer.open) {
        e.preventDefault();
        closeDrawer();
      }
    };

    drawer.addEventListener("click", onDialogClick);
    drawer.addEventListener("cancel", onCancel);
    document.addEventListener("keydown", onDrawerKeyDown);

    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", onScrollFallback);
      drawer.removeEventListener("click", onDialogClick);
      drawer.removeEventListener("cancel", onCancel);
      document.removeEventListener("keydown", onDrawerKeyDown);
    };
  }, []);

  const openDrawer = async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;

    drawer.showModal();
    const supportsInitialTarget =
      typeof CSS !== "undefined" &&
      CSS.supports?.("scroll-initial-target", "nearest");

    if (!supportsInitialTarget) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" as ScrollBehavior });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  };

  const closeDrawer = () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  };

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith("/tentang/");
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
        isScrolled
          ? "border-rule-strong surface-frosted backdrop-blur-md shadow-plate"
          : "border-rule bg-surface"
      )}
    >
      <div className="container flex h-[var(--header-height)] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3 whitespace-nowrap group">
          <Image
            src={site.logoUrl}
            alt={`Logo ${site.brandFullName}`}
            width={376}
            height={536}
            priority
            className="h-11 w-auto shrink-0"
            style={{ aspectRatio: "376 / 536" }}
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-tight text-ink sm:text-[15px]">
              {site.brandName}
            </span>
            <span className="mt-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted hidden sm:block">
              {site.branchSubtitle}
            </span>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navigasi utama"
          ref={dropdownWrapperRef}
        >
          {navigation.items.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const active = isRouteActive(item.href);
            const isOpen = activeDropdown === item.label;

            if (hasChildren) {
              return (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setActiveDropdown(isOpen ? null : item.label)}
                    className={cn(
                      "relative inline-flex h-11 items-center gap-1.5 whitespace-nowrap px-3.5 text-sm font-medium transition-colors",
                      active
                        ? "text-ink font-semibold"
                        : "text-ink-secondary hover:text-ink"
                    )}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-150",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                    {active && (
                      <span
                        className="absolute inset-x-3 bottom-1 border-b-2 border-copper"
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      aria-label={`Submenu ${item.label}`}
                      className="absolute left-0 top-full mt-1 min-w-[240px] rounded-folio border border-rule-strong bg-surface p-1.5 shadow-lift"
                    >
                      {item.children?.map((child) => {
                        const childActive = pathname === child.href;
                        return (
                          <Link
                            key={child.href}
                            href={child.href}
                            role="menuitem"
                            aria-current={childActive ? "page" : undefined}
                            onClick={() => setActiveDropdown(null)}
                            className={cn(
                              "flex min-h-[42px] items-center justify-between whitespace-nowrap rounded-folio px-3 py-2 text-sm transition-colors",
                              childActive
                                ? "bg-copper-soft font-semibold text-copper border-l-2 border-copper"
                                : "text-ink-secondary hover:bg-sunken hover:text-ink"
                            )}
                          >
                            <span>{child.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex h-11 items-center whitespace-nowrap px-3.5 text-sm font-medium transition-colors",
                  active
                    ? "text-ink font-semibold"
                    : "text-ink-secondary hover:text-ink"
                )}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3 bottom-1 border-b-2 border-copper"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <a
            href={navigation.headerCtaHref}
            target={navigation.headerCtaHref.startsWith("http") ? "_blank" : undefined}
            rel={navigation.headerCtaHref.startsWith("http") ? "noopener noreferrer" : undefined}
            className="hidden min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-copper-fill px-5 py-2 text-sm font-semibold text-copper-on-fill shadow-plate transition-colors hover:bg-copper-hover sm:inline-flex"
          >
            <span>{navigation.headerCtaLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            ref={openBtnRef}
            type="button"
            onClick={openDrawer}
            aria-label="Buka menu navigasi"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-folio border border-rule bg-surface text-ink transition-colors hover:border-copper hover:text-copper lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        data-scroll-progress
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left scale-x-0 bg-copper-fill"
      />

      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        className="folio-drawer lg:hidden"
        aria-label="Menu navigasi seluler"
      >
        <div ref={scrollerRef} className="folio-drawer-scroller">
          <nav ref={sheetRef} aria-label="Navigasi seluler" className="folio-drawer-sheet">
            <div className="flex items-center justify-between border-b border-rule px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src={site.logoUrl}
                  alt={`Logo ${site.brandName}`}
                  width={376}
                  height={536}
                  className="h-10 w-auto"
                  style={{ aspectRatio: "376 / 536" }}
                />
                <div className="leading-tight">
                  <span className="block font-display text-sm font-bold text-ink">
                    {site.brandName}
                  </span>
                  <span className="block font-mono text-[11px] text-ink-muted">
                    {site.branchSubtitle}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Tutup menu navigasi"
                autoFocus
                className="inline-flex h-11 w-11 items-center justify-center rounded-folio border border-rule bg-surface text-ink hover:border-copper hover:text-copper"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 pb-[max(2rem,env(safe-area-inset-bottom))]">
              <ul className="divide-y divide-rule">
                {navigation.items.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const active = isRouteActive(item.href);
                  const isExpanded = mobileExpanded === item.label;

                  return (
                    <li key={item.label} className="py-1">
                      <div className="flex items-center justify-between gap-2">
                        <Link
                          href={item.href}
                          aria-current={active && !hasChildren ? "page" : undefined}
                          onClick={closeDrawer}
                          className={cn(
                            "flex min-h-[44px] flex-1 items-center px-2 text-base font-medium transition-colors",
                            active ? "text-copper font-semibold" : "text-ink hover:text-copper"
                          )}
                        >
                          {item.label}
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            onClick={() =>
                              setMobileExpanded(isExpanded ? null : item.label)
                            }
                            aria-expanded={isExpanded}
                            aria-label={`${isExpanded ? "Tutup" : "Buka"} submenu ${item.label}`}
                            className="inline-flex h-11 w-11 items-center justify-center rounded-folio border border-rule text-ink-secondary hover:border-copper hover:text-copper"
                          >
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 transition-transform",
                                isExpanded && "rotate-180"
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                      </div>

                      {hasChildren && isExpanded && (
                        <ul className="mb-2 ml-3 border-l border-rule pl-3 space-y-1">
                          {item.children?.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  aria-current={childActive ? "page" : undefined}
                                  onClick={closeDrawer}
                                  className={cn(
                                    "flex min-h-[44px] items-center px-2 text-sm transition-colors",
                                    childActive
                                      ? "font-semibold text-copper"
                                      : "text-ink-secondary hover:text-ink"
                                  )}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 space-y-3 border-t border-rule pt-5">
                <a
                  href={navigation.headerCtaHref}
                  target={navigation.headerCtaHref.startsWith("http") ? "_blank" : undefined}
                  rel={navigation.headerCtaHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-folio bg-copper-fill px-4 py-3 text-sm font-semibold text-copper-on-fill hover:bg-copper-hover"
                >
                  <span>{navigation.headerCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={navigation.mobileSecondaryHref}
                  target={navigation.mobileSecondaryHref.startsWith("http") ? "_blank" : undefined}
                  rel={navigation.mobileSecondaryHref.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-folio border border-rule-strong bg-surface px-4 py-3 text-sm font-medium text-ink hover:border-copper hover:text-copper"
                >
                  <span>{navigation.mobileSecondaryLabel}</span>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
