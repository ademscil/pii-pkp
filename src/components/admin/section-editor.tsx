"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Save,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  ImageIcon,
  CheckCircle2,
  AlertCircle,
  Code2,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { MediaPickerModal } from "@/components/admin/media-picker-modal";
import type { CmsSectionKey } from "@/lib/cms-schema";
import type { UserRole } from "@/db/schema";

const FIELD_LABELS: Record<string, string> = {
  brandName: "Nama Brand",
  brandFullName: "Nama Lengkap Organisasi",
  branchSubtitle: "Subjudul Cabang",
  branchPeriodLabel: "Label Periode Cabang",
  logoUrl: "URL Logo Resmi",
  ogImageUrl: "URL Gambar Open Graph (OG)",
  siteUrl: "URL Utama Situs",
  seoTitle: "Judul SEO Default",
  seoTitleTemplate: "Template Judul SEO",
  seoDescription: "Deskripsi SEO",
  seoKeywords: "Kata Kunci SEO",
  footerDescription: "Deskripsi Footer",
  addressLabel: "Label Alamat",
  address: "Alamat Sekretariat",
  coordinates: "Koordinat",
  phone: "Nomor Telepon / WhatsApp",
  whatsappDigits: "Digit WhatsApp (tanpa +)",
  email: "Email Resmi",
  copyrightText: "Teks Hak Cipta",
  portalLabel: "Label Portal Bawah",
  channelsHeading: "Judul Kanal Media Sosial",
  channelsDescription: "Deskripsi Kanal Media Sosial",
  skipToContentLabel: "Label Skip Link Aksesibilitas",
  items: "Daftar Item",
  headerCtaLabel: "Label Tombol CTA Header",
  headerCtaHref: "Tautan Tombol CTA Header",
  mobileSecondaryLabel: "Label Tombol Sekunder Mobile",
  mobileSecondaryHref: "Tautan Tombol Sekunder Mobile",
  sitemapHeading: "Judul Peta Situs Footer",
  sitemapLinks: "Tautan Peta Situs",
  portalHeading: "Judul Portal Nasional Footer",
  portalLinks: "Tautan Portal Nasional",
  socials: "Akun Media Sosial",
  hashtags: "Tagar Resmi",
  orgLabel: "Label Organisasi",
  branchLabel: "Label Cabang",
  headline: "Judul Utama (H1)",
  description: "Deskripsi",
  primaryCtaLabel: "Label CTA Utama",
  primaryCtaHref: "Tautan CTA Utama",
  secondaryCtaLabel: "Label CTA Sekunder",
  secondaryCtaHref: "Tautan CTA Sekunder",
  pathwayLabel: "Label Pemilih Jalur",
  characterImageUrl: "URL Gambar Karakter Hero",
  characterAlt: "Alt Text Gambar Karakter",
  pathways: "Jalur Profesi (3)",
  metrics: "Angka Statistik KPI",
  heading: "Judul Bagian",
  subheading: "Subjudul",
  legalBasisLabel: "Label Dasar Hukum",
  checklistHeading: "Judul Simulasi Checklist",
  checklistCompleteMessage: "Pesan Selesai Checklist",
  documentsHeading: "Judul Berkas Portofolio",
  chartHeading: "Judul Grafik FAIP",
  whatsappCtaLabel: "Label Tombol WhatsApp",
  tracks: "Jenjang Sertifikasi",
  faipBenchmarks: "Data Grafik Ambang FAIP",
  supportPillars: "Pilar Layanan Cabang",
  secretariatCtaLabel: "Label Kontak Sekretariat",
  title: "Judul",
  subtitle: "Subjudul",
  label: "Label",
  href: "Tautan URL",
  url: "URL",
  link: "Tautan",
  image: "URL Gambar",
  logo: "URL Logo",
  iconKey: "Ikon",
  role: "Jabatan / Peran",
  name: "Nama",
  category: "Kategori",
  shortCategory: "Label Kategori Pendek",
  categories: "Daftar Kategori Filter",
  excerpt: "Ringkasan",
  date: "Tanggal",
  author: "Penulis",
  mode: "Mode Pelaksanaan",
  location: "Lokasi / Zoom ID",
  accreditationLabel: "Label Akreditasi",
  filesize: "Ukuran / Sumber",
  updatedAt: "Keterangan Pembaruan",
  isOfficialVerified: "Terverifikasi Resmi",
  criteria: "Kriteria Persyaratan",
  documents: "Dokumen Portofolio",
  majelisDuration: "Estimasi Sidang",
  ctaText: "Label Tombol CTA",
  ctaUrl: "Tautan CTA",
  ctaLabel: "Label Tombol CTA",
  ctaHref: "Tautan CTA",
  targetAudience: "Profil Sasaran",
  minExp: "Pengalaman Minimum",
  credits: "Kredit / Skor",
  badge: "Label Badge",
  code: "Kode Singkat",
  tabLabel: "Label Tab",
  shortLabel: "Label Pendek",
  actionText: "Label Aksi",
  actionHref: "Tautan Aksi",
  elevationLabel: "Label Tahap 3D",
  azimuthLabel: "Label Koordinat 3D",
  datumLabel: "Label Datum 3D",
  count: "Angka",
  suffix: "Akhiran (mis. + / %)",
  jenjang: "Kode Jenjang",
  skorFaip: "Skor FAIP Minimum",
  pengalaman: "Tahun Pengalaman",
  skpk: "Kredit SKPK",
  body: "Isi Teks",
  lead: "Paragraf Pembuka",
  focusArea: "Label Fokus",
  focusDetail: "Detail Fokus",
  subFocus: "Subfokus",
  disciplines: "Disiplin Ilmu",
  recommendations: "Arahan Kerja",
  docUrl: "Tautan Terkait",
  docLabel: "Label Tautan Terkait",
  homeHeading: "Judul Bagian di Beranda",
  historyTitle: "Judul Sejarah",
  historyLead: "Lead Sejarah",
  historyParagraphs: "Paragraf Sejarah",
  historyArchiveCtaLabel: "Label Tombol Arsip Sejarah",
  timelineHeading: "Judul Linimasa",
  timelineSubtitle: "Subjudul Linimasa",
  epochs: "Fase Linimasa Beranda",
  timeline: "Tonggak Sejarah Lengkap",
  period: "Periode / Tahun",
  milestones: "Poin Capaian",
  visionTitle: "Judul Visi",
  visionText: "Teks Visi",
  missionsHeading: "Judul Misi",
  missions: "Daftar Misi",
  visionCtaLabel: "Label Tombol Visi-Misi",
  ethicsHeading: "Judul Kode Etik",
  ethicsBody: "Isi Kode Etik",
  boardTitle: "Judul Struktur Pengurus",
  boardPeriodNote: "Catatan Masa Bakti",
  boardSkBadge: "Badge SK Pengurus",
  boardCtaLabel: "Label Tombol Direktori",
  boardSections: "Unit & Bidang Pengurus",
  people: "Daftar Nama Pengurus",
  readMoreLabel: "Label Baca Selengkapnya",
  comparisonHeading: "Judul Komparasi Legalitas",
  comparisonSubheading: "Subjudul Komparasi",
  nonMemberTitle: "Judul Kolom Non-STRI",
  nonMemberBody: "Isi Kolom Non-STRI",
  memberTitle: "Judul Kolom Ber-STRI",
  memberBody: "Isi Kolom Ber-STRI",
  pillars: "Pilar Manfaat",
  advantages: "Daftar Keuntungan",
  searchPlaceholder: "Placeholder Pencarian",
  width: "Lebar Asli (px)",
  height: "Tinggi Asli (px)",
  children: "Submenu Dropdown",
  sejarahHeroTitle: "Judul Hero /tentang/sejarah",
  visiMisiHeroTitle: "Judul Hero /tentang/visi-misi",
  visiMisiHeroSubtitle: "Subjudul Hero /tentang/visi-misi",
  backToHomeLabel: "Label Kembali ke Beranda",
  notFoundCode: "Kode Halaman 404",
  notFoundTitle: "Judul Halaman 404",
  notFoundDescription: "Deskripsi Halaman 404",
  errorTitle: "Judul Batas Error",
  errorDescription: "Deskripsi Batas Error",
};

const ENUM_OPTIONS: Record<string, string[]> = {
  iconKey: ["droplets", "cpu", "lightbulb", "anchor", "shield", "award", "briefcase", "trending"],
  mode: ["Online", "Offline", "Hybrid"],
  name: ["Facebook", "Instagram", "X", "LinkedIn", "YouTube"],
  id: ["graduate", "practitioner", "consultant"],
};

function labelFor(key: string): string {
  return FIELD_LABELS[key] ?? key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
}

function isMediaField(key: string): boolean {
  return /url|image|logo/i.test(key) && !/siteUrl|ctaUrl|docUrl/i.test(key);
}

function isLongText(key: string, value: string): boolean {
  return (
    value.length > 75 ||
    /description|excerpt|body|lead|subtitle|text|paragraphs|message|address/i.test(key)
  );
}

function cloneEmptyTemplate(sample: unknown): unknown {
  if (typeof sample === "string") return "";
  if (typeof sample === "number") return 0;
  if (typeof sample === "boolean") return false;
  if (Array.isArray(sample)) return [];
  if (sample && typeof sample === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(sample as Record<string, unknown>)) {
      if (k === "id") {
        out[k] = `item-${Date.now()}`;
      } else if (k === "width") {
        out[k] = 240;
      } else if (k === "height") {
        out[k] = 120;
      } else if (typeof v === "boolean") {
        out[k] = v;
      } else if (k === "mode") {
        out[k] = "Online";
      } else if (k === "iconKey") {
        out[k] = v;
      } else if (k === "name" && ENUM_OPTIONS.name.includes(String(v))) {
        out[k] = v;
      } else {
        out[k] = cloneEmptyTemplate(v);
      }
    }
    return out;
  }
  return "";
}

function setAtPath(obj: unknown, path: (string | number)[], value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(obj)) {
    const copy = [...obj];
    copy[head as number] = setAtPath(copy[head as number], rest, value);
    return copy;
  }
  const copy = { ...(obj as Record<string, unknown>) };
  copy[head as string] = setAtPath(copy[head as string], rest, value);
  return copy;
}

interface SectionEditorProps {
  sectionKey: CmsSectionKey;
  title: string;
  description: string;
  initialData: unknown;
  userRole: UserRole;
}

export function SectionEditor({
  sectionKey,
  title,
  description,
  initialData,
  userRole,
}: SectionEditorProps) {
  const [data, setData] = useState<unknown>(initialData);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; message: string } | null>(null);
  const [jsonMode, setJsonMode] = useState(false);
  const [jsonDraft, setJsonDraft] = useState("");
  const [collapsedMap, setCollapsedMap] = useState<Record<string, boolean>>({});
  const [pickerTarget, setPickerTarget] = useState<(string | number)[] | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    let payload = data;

    if (jsonMode) {
      try {
        payload = JSON.parse(jsonDraft);
      } catch {
        setStatus({ type: "err", message: "Format JSON tidak valid. Periksa tanda koma/kutip." });
        setSaving(false);
        return;
      }
    }

    try {
      const res = await fetch(`/api/cms/sections/${sectionKey}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: payload }),
      });
      const json = (await res.json()) as { data?: unknown; error?: string };
      if (!res.ok) {
        setStatus({ type: "err", message: json.error ?? "Gagal menyimpan perubahan." });
        setSaving(false);
        return;
      }
      setData(json.data);
      if (jsonMode) setJsonDraft(JSON.stringify(json.data, null, 2));
      setStatus({
        type: "ok",
        message: "Perubahan berhasil disimpan & langsung dipublikasikan ke portal!",
      });
    } catch {
      setStatus({ type: "err", message: "Koneksi gagal saat menyimpan." });
    } finally {
      setSaving(false);
    }
  };

  const toggleJsonMode = () => {
    if (!jsonMode) {
      setJsonDraft(JSON.stringify(data, null, 2));
      setJsonMode(true);
    } else {
      try {
        setData(JSON.parse(jsonDraft));
        setJsonMode(false);
      } catch {
        setStatus({ type: "err", message: "Perbaiki JSON sebelum kembali ke mode visual." });
      }
    }
  };

  const renderField = (
    key: string,
    val: unknown,
    path: (string | number)[],
    parentKey?: string
  ): React.ReactNode => {
    const fieldId = `cms-${path.join("-")}`;

    if (typeof val === "boolean") {
      return (
        <label
          key={fieldId}
          htmlFor={fieldId}
          className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-folio border border-rule bg-canvas px-4 py-2 text-sm text-ink"
        >
          <input
            id={fieldId}
            type="checkbox"
            checked={val}
            onChange={(e) => setData((prev: unknown) => setAtPath(prev, path, e.target.checked))}
            className="h-4 w-4 shrink-0"
          />
          <span className="font-medium">{labelFor(key)}</span>
        </label>
      );
    }

    if (typeof val === "number") {
      return (
        <div key={fieldId} className="space-y-1.5">
          <label htmlFor={fieldId} className="block text-xs font-semibold text-ink-secondary">
            {labelFor(key)}
          </label>
          <input
            id={fieldId}
            type="number"
            value={Number.isFinite(val) ? val : 0}
            onChange={(e) =>
              setData((prev: unknown) => setAtPath(prev, path, Number(e.target.value)))
            }
            className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas px-3.5 text-base font-mono tabular-nums text-ink focus:border-copper sm:text-sm"
          />
        </div>
      );
    }

    if (typeof val === "string") {
      const enumOpts =
        key === "name" && parentKey === "socials"
          ? ENUM_OPTIONS.name
          : key === "id" && parentKey === "pathways"
            ? ENUM_OPTIONS.id
            : key === "mode" || key === "iconKey"
              ? ENUM_OPTIONS[key]
              : undefined;

      if (enumOpts) {
        return (
          <div key={fieldId} className="space-y-1.5">
            <label htmlFor={fieldId} className="block text-xs font-semibold text-ink-secondary">
              {labelFor(key)}
            </label>
            <select
              id={fieldId}
              value={val}
              onChange={(e) => setData((prev: unknown) => setAtPath(prev, path, e.target.value))}
              className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas px-3.5 text-base text-ink focus:border-copper sm:text-sm"
            >
              {enumOpts.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        );
      }

      if (isMediaField(key)) {
        return (
          <div key={fieldId} className="space-y-1.5">
            <label htmlFor={fieldId} className="block text-xs font-semibold text-ink-secondary">
              {labelFor(key)}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id={fieldId}
                type="text"
                value={val}
                onChange={(e) => setData((prev: unknown) => setAtPath(prev, path, e.target.value))}
                className="min-h-[44px] flex-1 rounded-folio border border-rule-strong bg-canvas px-3.5 text-base font-mono text-ink focus:border-copper sm:text-sm"
              />
              <button
                type="button"
                onClick={() => setPickerTarget(path)}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-folio border border-copper bg-copper-soft px-4 py-2 text-xs font-semibold text-copper transition-colors hover:bg-copper-fill hover:text-copper-on-fill"
              >
                <ImageIcon className="h-4 w-4" aria-hidden="true" />
                <span>Pilih / Upload</span>
              </button>
            </div>
          </div>
        );
      }

      if (isLongText(key, val)) {
        return (
          <div key={fieldId} className="space-y-1.5 sm:col-span-2">
            <label htmlFor={fieldId} className="block text-xs font-semibold text-ink-secondary">
              {labelFor(key)}
            </label>
            <textarea
              id={fieldId}
              rows={val.length > 160 ? 4 : 3}
              value={val}
              onChange={(e) => setData((prev: unknown) => setAtPath(prev, path, e.target.value))}
              className="w-full rounded-folio border border-rule-strong bg-canvas px-3.5 py-2.5 text-base text-ink focus:border-copper sm:text-sm"
            />
          </div>
        );
      }

      return (
        <div key={fieldId} className="space-y-1.5">
          <label htmlFor={fieldId} className="block text-xs font-semibold text-ink-secondary">
            {labelFor(key)}
          </label>
          <input
            id={fieldId}
            type="text"
            value={val}
            onChange={(e) => setData((prev: unknown) => setAtPath(prev, path, e.target.value))}
            className="min-h-[44px] w-full rounded-folio border border-rule-strong bg-canvas px-3.5 text-base text-ink focus:border-copper sm:text-sm"
          />
        </div>
      );
    }

    if (Array.isArray(val)) {
      const isPrimitiveArray = val.length === 0 || typeof val[0] === "string";
      const moveItem = (from: number, to: number) => {
        if (to < 0 || to >= val.length) return;
        const copy = [...val];
        const [moved] = copy.splice(from, 1);
        copy.splice(to, 0, moved);
        setData((prev: unknown) => setAtPath(prev, path, copy));
      };
      const removeItem = (idx: number) => {
        const copy = val.filter((_, i) => i !== idx);
        setData((prev: unknown) => setAtPath(prev, path, copy));
      };
      const addItem = () => {
        const newItem = isPrimitiveArray
          ? ""
          : val[0]
            ? cloneEmptyTemplate(val[0])
            : { label: "", href: "/" };
        setData((prev: unknown) => setAtPath(prev, path, [...val, newItem]));
      };

      return (
        <div key={fieldId} className="space-y-3 sm:col-span-2 rounded-plate border border-rule bg-sunken p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold text-ink">
              {labelFor(key)}{" "}
              <span className="font-mono text-xs font-normal text-ink-muted tabular-nums">
                ({val.length})
              </span>
            </h3>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-copper-fill px-3.5 py-1.5 text-xs font-semibold text-copper-on-fill hover:bg-copper-hover"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tambah</span>
            </button>
          </div>

          {isPrimitiveArray ? (
            <div className="space-y-2">
              {val.map((entry, idx) => (
                <div key={`${fieldId}-${idx}`} className="flex items-center gap-2">
                  <input
                    aria-label={`${labelFor(key)} #${idx + 1}`}
                    type="text"
                    value={String(entry)}
                    onChange={(e) =>
                      setData((prev: unknown) => setAtPath(prev, [...path, idx], e.target.value))
                    }
                    className="min-h-[42px] flex-1 rounded-folio border border-rule-strong bg-surface px-3 text-base text-ink focus:border-copper sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => moveItem(idx, idx - 1)}
                    disabled={idx === 0}
                    aria-label="Naikkan urutan"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-folio border border-rule bg-surface text-ink-secondary disabled:opacity-40"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    aria-label="Hapus baris"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-folio border border-rule bg-surface text-status-err hover:bg-status-err-soft"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {val.map((entry, idx) => {
                const itemObj = entry as Record<string, unknown>;
                const cardKey = `${fieldId}-${idx}`;
                const isCollapsed = Boolean(collapsedMap[cardKey]);
                const summaryText =
                  String(
                    itemObj.title ??
                      itemObj.name ??
                      itemObj.heading ??
                      itemObj.label ??
                      itemObj.code ??
                      itemObj.period ??
                      `Item #${idx + 1}`
                  ) || `Item #${idx + 1}`;

                return (
                  <div key={cardKey} className="rounded-folio border border-rule bg-surface shadow-sm">
                    <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-rule">
                      <button
                        type="button"
                        onClick={() =>
                          setCollapsedMap((prev) => ({ ...prev, [cardKey]: !prev[cardKey] }))
                        }
                        className="flex min-w-0 flex-1 items-center gap-2 text-left text-sm font-semibold text-ink"
                      >
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-copper transition-transform ${
                            isCollapsed ? "-rotate-90" : ""
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-xs text-ink-muted tabular-nums">
                          #{idx + 1}
                        </span>
                        <span className="truncate">{summaryText}</span>
                      </button>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveItem(idx, idx - 1)}
                          disabled={idx === 0}
                          aria-label="Naikkan item"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule text-ink-secondary disabled:opacity-35"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItem(idx, idx + 1)}
                          disabled={idx === val.length - 1}
                          aria-label="Turunkan item"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule text-ink-secondary disabled:opacity-35"
                        >
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          aria-label="Hapus item"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-rule text-status-err hover:bg-status-err-soft"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {!isCollapsed && (
                      <div className="grid gap-4 p-4 sm:grid-cols-2">
                        {Object.entries(itemObj).map(([childKey, childVal]) =>
                          renderField(childKey, childVal, [...path, idx, childKey], key)
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-col gap-4 rounded-plate border border-rule bg-surface p-6 shadow-plate sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>
          <p className="text-sm text-ink-secondary">{description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {userRole === "SUPERADMIN" && (
            <button
              type="button"
              onClick={toggleJsonMode}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rule-strong bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-copper"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>{jsonMode ? "Mode Visual" : "Mode JSON"}</span>
            </button>
          )}
          <Link
            href="/"
            target="_blank"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-rule bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-copper"
          >
            <span>Lihat Hasil</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-copper-fill px-5 py-2 text-xs font-semibold text-copper-on-fill shadow-plate hover:bg-copper-hover disabled:opacity-60"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{saving ? "Menyimpan..." : "Simpan & Publikasikan"}</span>
          </button>
        </div>
      </div>

      {status && (
        <div
          role={status.type === "err" ? "alert" : "status"}
          className={`flex items-center gap-3 rounded-folio border px-4 py-3 text-sm font-medium ${
            status.type === "ok"
              ? "border-status-ok bg-status-ok-soft text-status-ok"
              : "border-status-err bg-status-err-soft text-status-err"
          }`}
        >
          {status.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <div className="rounded-plate border border-rule bg-surface p-6 shadow-plate">
        {jsonMode ? (
          <div className="space-y-2">
            <label htmlFor="raw-json-editor" className="block text-xs font-semibold text-ink-secondary">
              Payload JSON Tervalidasi Zod ({sectionKey})
            </label>
            <textarea
              id="raw-json-editor"
              rows={24}
              value={jsonDraft}
              onChange={(e) => setJsonDraft(e.target.value)}
              spellCheck={false}
              className="w-full rounded-folio border border-rule-strong bg-canvas p-4 font-mono text-xs text-ink focus:border-copper"
            />
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {Object.entries(data as Record<string, unknown>).map(([k, v]) =>
              renderField(k, v, [k])
            )}
          </div>
        )}
      </div>

      {/* Bottom Sticky Save Bar for long sections */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-copper-fill px-7 py-3 text-sm font-semibold text-copper-on-fill shadow-plate hover:bg-copper-hover disabled:opacity-60"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{saving ? "Menyimpan..." : "Simpan & Publikasikan"}</span>
        </button>
      </div>

      <MediaPickerModal
        open={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (pickerTarget) {
            setData((prev: unknown) => setAtPath(prev, pickerTarget, url));
          }
          setPickerTarget(null);
        }}
      />
    </div>
  );
}
