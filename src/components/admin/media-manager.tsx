"use client";

import { useState, type ChangeEvent } from "react";
import { Upload, Trash2, FileText, HardDrive, Copy, Check } from "lucide-react";

interface MediaAsset {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  storageDriver: "s3" | "local";
  uploadedBy: string;
  createdAt: string;
}

interface MediaManagerProps {
  initialItems: MediaAsset[];
  driverLabel: string;
}

export function MediaManager({ initialItems, driverLabel }: MediaManagerProps) {
  const [items, setItems] = useState<MediaAsset[]>(initialItems);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);

    try {
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.append("file", file);
        const res = await fetch("/api/cms/media", { method: "POST", body: form });
        const json = (await res.json()) as { item?: MediaAsset; error?: string };
        if (!res.ok || !json.item) {
          throw new Error(json.error ?? `Gagal mengunggah ${file.name}`);
        }
        setItems((prev) => [json.item!, ...prev]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengunggah file.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (asset: MediaAsset) => {
    if (!window.confirm(`Hapus file "${asset.originalName}" secara permanen?`)) return;
    setError(null);
    try {
      const res = await fetch(`/api/cms/media/${asset.id}`, { method: "DELETE" });
      if (!res.ok) {
        const json = (await res.json()) as { error?: string };
        throw new Error(json.error ?? "Gagal menghapus file");
      }
      setItems((prev) => prev.filter((i) => i.id !== asset.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal menghapus file.");
    }
  };

  const handleCopy = async (asset: MediaAsset) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopiedId(asset.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 rounded-plate border border-rule bg-surface p-6 shadow-plate sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-ink">Pustaka Media & Dokumen</h1>
          <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
            <HardDrive className="h-3.5 w-3.5 text-copper" aria-hidden="true" />
            <span>Penyimpanan aktif: {driverLabel}</span>
          </p>
        </div>

        <label className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-copper-fill px-5 py-2.5 text-xs font-semibold text-copper-on-fill shadow-plate hover:bg-copper-hover">
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{uploading ? "Mengunggah..." : "Unggah Gambar / PDF"}</span>
          <input
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"
            onChange={handleUpload}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>

      {error && (
        <div role="alert" className="rounded-folio border border-status-err bg-status-err-soft px-4 py-3 text-sm font-medium text-status-err">
          {error}
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-plate border-2 border-dashed border-rule bg-surface p-16 text-center space-y-2">
          <p className="font-display text-lg font-bold text-ink">Belum ada media yang diunggah</p>
          <p className="text-sm text-ink-secondary">
            Unggah PNG, JPG, WebP, GIF, atau PDF (maksimal 10 MB per file). File akan langsung dapat
            dipilih dari seluruh editor CMS.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((asset) => {
            const isImg = asset.mimeType.startsWith("image/");
            const copied = copiedId === asset.id;
            return (
              <div
                key={asset.id}
                className="flex flex-col overflow-hidden rounded-plate border border-rule bg-surface shadow-plate"
              >
                <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-sunken">
                  {isImg ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset.url}
                      alt={asset.originalName}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <FileText className="h-10 w-10 text-copper" aria-hidden="true" />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                  <div className="space-y-1">
                    <p className="truncate text-sm font-semibold text-ink" title={asset.originalName}>
                      {asset.originalName}
                    </p>
                    <p className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {Math.max(1, Math.round(asset.sizeBytes / 1024))} KB · {asset.storageDriver.toUpperCase()}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(asset)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-folio border border-rule bg-canvas px-3 py-1.5 text-xs font-semibold text-ink hover:border-copper hover:text-copper"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-status-ok" aria-hidden="true" />
                          <span>Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin URL</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(asset)}
                      aria-label={`Hapus ${asset.originalName}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-folio border border-rule bg-canvas text-status-err hover:bg-status-err-soft"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
