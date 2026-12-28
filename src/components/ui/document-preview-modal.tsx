"use client";

import { useEffect, useRef } from "react";
import { X, Download, ExternalLink, ShieldCheck, FileText } from "lucide-react";

export interface PreviewableDocument {
  id: string;
  title: string;
  category: string;
  description: string;
  filesize: string;
  updatedAt: string;
  href: string;
  isOfficialVerified: boolean;
}

interface DocumentPreviewModalProps {
  doc: PreviewableDocument | null;
  onClose: () => void;
}

export function DocumentPreviewModal({ doc, onClose }: DocumentPreviewModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const isPdf = Boolean(doc?.href.endsWith(".pdf"));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (doc && !dialog.open) {
      dialog.showModal();
    } else if (!doc && dialog.open) {
      dialog.close();
    }
  }, [doc]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    const handleBackdropClick = (e: MouseEvent) => {
      if (e.target === dialog) {
        dialog.close();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="folio-dialog"
      aria-labelledby={doc ? `doc-modal-title-${doc.id}` : undefined}
    >
      {doc && (
        <div className="flex max-h-[90dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-rule bg-sunken px-6 py-4">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="border border-rule-strong px-2 py-0.5 text-ink">
                  {doc.category}
                </span>
                {doc.isOfficialVerified && (
                  <span className="inline-flex items-center gap-1 text-status-ok font-medium">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Terverifikasi
                  </span>
                )}
                <span className="text-ink-muted tabular-nums">{doc.filesize}</span>
              </div>
              <h2
                id={`doc-modal-title-${doc.id}`}
                className="font-display text-lg font-semibold text-ink sm:text-xl"
              >
                {doc.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-folio border border-rule bg-surface text-ink transition-colors hover:border-copper hover:text-copper"
              aria-label="Tutup pratinjau dokumen"
              autoFocus
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-6 space-y-5">
            <p className="text-sm leading-relaxed text-ink-secondary">{doc.description}</p>

            {isPdf ? (
              <div className="aspect-[4/3] w-full border border-rule bg-sunken">
                <iframe
                  src={`${doc.href}#view=FitH`}
                  title={doc.title}
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-3 border border-rule bg-sunken p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <FileText className="h-4 w-4 text-copper" aria-hidden="true" />
                  <span>Tautan Rujukan Resmi Eksternal</span>
                </div>
                <p className="text-xs leading-relaxed text-ink-secondary">
                  Dokumen ini tersedia di situs resmi negara atau Pengurus Pusat PII. Gunakan tombol
                  di bawah untuk membuka versi terbaru di tab baru.
                </p>
                <p className="truncate font-mono text-xs text-ink-muted">{doc.href}</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule bg-sunken px-6 py-4">
            <span className="font-mono text-xs text-ink-muted">{doc.updatedAt}</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] items-center justify-center rounded-folio border border-rule bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-copper"
              >
                Tutup
              </button>
              <a
                href={doc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-folio bg-copper-fill px-5 py-2 text-xs font-semibold text-copper-on-fill transition-colors hover:bg-copper-hover"
              >
                {isPdf ? (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Unduh PDF</span>
                  </>
                ) : (
                  <>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Buka Portal Resmi</span>
                  </>
                )}
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
