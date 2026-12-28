"use client";

import { useState, useRef, useEffect } from "react";
import { Copy, Check } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label: string;
  copiedLabel?: string;
  className?: string;
  showValue?: boolean;
}

export function CopyButton({
  value,
  label,
  copiedLabel = "Disalin",
  className = "",
  showValue = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-folio border border-rule bg-surface px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-copper hover:text-copper ${className}`}
      aria-label={
        copied
          ? `${copiedLabel}: ${value}`
          : showValue
            ? `${value} — ${label}`
            : label
      }
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 shrink-0 text-status-ok" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
      )}
      <span className="truncate font-mono tabular-nums">
        {copied ? copiedLabel : showValue ? value : label}
      </span>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? `${value} berhasil disalin ke papan klip.` : ""}
      </span>
    </button>
  );
}
