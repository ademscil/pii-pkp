"use client";

import { useEffect, useCallback } from "react";
import { Sun, Moon } from "lucide-react";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getEffectiveScheme(metaContent: string): "light" | "dark" {
  if (metaContent === "dark" || metaContent === "light") return metaContent;
  return getSystemScheme();
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const applyScheme = useCallback((value: "light" | "dark" | null) => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = value ?? "light dark";
    }
  }, []);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const next = event.newValue;
      if (next === "light" || next === "dark") {
        applyScheme(next);
      } else {
        applyScheme(null);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [applyScheme]);

  const handleToggle = () => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    const currentMeta = meta?.content ?? "light dark";
    const rendered = getEffectiveScheme(currentMeta);
    const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target === system) {
        // User undid their override — restore system tracking
        window.localStorage.removeItem(STORAGE_KEY);
        applyScheme(null);
      } else {
        window.localStorage.setItem(STORAGE_KEY, target);
        applyScheme(target);
      }
    } catch {
      // Fallback when storage is blocked
      applyScheme(target === system ? null : target);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-folio border border-rule bg-surface text-ink transition-colors hover:border-copper hover:text-copper ${className}`}
      title="Ubah tema tampilan (Terang / Gelap)"
    >
      <span className="theme-icon-moon items-center justify-center">
        <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
        <span className="sr-only">Aktifkan mode gelap</span>
      </span>
      <span className="theme-icon-sun items-center justify-center">
        <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
        <span className="sr-only">Aktifkan mode terang</span>
      </span>
    </button>
  );
}
