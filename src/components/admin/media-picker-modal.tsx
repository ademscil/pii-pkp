"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { X, Upload, FileText, Check } from "lucide-react";

interface MediaItem {
  id: string;
  originalName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
}

interface MediaPickerModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
}

export function MediaPickerModal({ open, onClose, onSelect }: MediaPickerModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      void loadMedia();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => onClose();
    const handleClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleClick);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleClick);
    };
  }, [onClose]);

  const loadMedia = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cms/media");
      const json = (await res.json()) as { items?: MediaItem[]; error?: string };
      if (!res.ok) throw new Error(json.error ?? "Gagal memuat pustaka media");
      setItems(json.items ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat media");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/cms/media", { method: "POST", body: form });
      const json = (await res.json()) as { item?: MediaItem; error?: string };
      if (!res.ok || !json.item) throw new Error(json.error ?? "Upload gagal");
      setItems((prev) => [json.item!, ...prev]);
      onSelect(json.item.url);
      dialogRef.current?.close();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload gagal");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <dialog ref={dialogRef} className="folio-dialog" aria-labelledby="media-picker-title">
      <div className="flex max-h-[90dvh] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-rule bg-sunken px-6 py-4">
          <h2 id="media-picker-title" className="font-display text-lg font-bold text-ink">
            Pilih atau Unggah Media
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Tutup pemilih media"
            className="inline-flex h-10 w-10 items-center justify-center rounded-folio border border-rule bg-surface text-ink hover:border-copper"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-6 space-y-5">
          <label className="flex min-h-[56px] cursor-pointer items-center justify-center gap-2 rounded-folio border-2 border-dashed border-rule-strong bg-copper-soft px-4 py-4 text-sm font-semibold text-copper transition-colors hover:border-copper">
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{uploading ? "Mengunggah file..." : "Unggah Gambar (PNG/JPG/WebP) atau PDF (Maks 10MB)"}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"
              onChange={handleUpload}
              disabled={uploading}
              className="sr-only"
            />
          </label>

          {error && (
            <div role="alert" className="rounded-folio bg-status-err-soft px-4 py-3 text-xs font-medium text-status-err">
              {error}
            </div>
          )}

          {loading ? (
            <p className="py-10 text-center text-sm text-ink-muted">Memuat pustaka media...</p>
          ) : items.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-muted">
              Belum ada file di pustaka media. Unggah file di atas untuk langsung memakainya.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {items.map((item) => {
                const isImg = item.mimeType.startsWith("image/");
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelect(item.url);
                      dialogRef.current?.close();
                    }}
                    className="group flex flex-col overflow-hidden rounded-folio border border-rule bg-canvas text-left transition-colors hover:border-copper"
                  >
                    <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-sunken">
                      {isImg ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={item.url}
                          alt={item.originalName}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <FileText className="h-8 w-8 text-copper" aria-hidden="true" />
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 p-2.5">
                      <span className="truncate text-xs font-medium text-ink">
                        {item.originalName}
                      </span>
                      <Check className="h-3.5 w-3.5 shrink-0 text-copper opacity-0 group-hover:opacity-100" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
