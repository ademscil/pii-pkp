import { z } from "zod";

export const safeUrlSchema = z
  .string()
  .trim()
  .min(1, "Tautan wajib diisi")
  .refine((val) => {
    if (
      val.startsWith("/") ||
      val.startsWith("#") ||
      val.startsWith("https://") ||
      val.startsWith("http://") ||
      val.startsWith("mailto:") ||
      val.startsWith("tel:")
    ) {
      return !val.toLowerCase().includes("javascript:");
    }
    return false;
  }, "Tautan harus diawali /, #, http://, https://, mailto:, atau tel:");

const optionalSafeUrlSchema = z
  .string()
  .trim()
  .refine((val) => {
    if (val === "") return true;
    return (
      (val.startsWith("/") ||
        val.startsWith("#") ||
        val.startsWith("https://") ||
        val.startsWith("http://") ||
        val.startsWith("mailto:") ||
        val.startsWith("tel:")) &&
      !val.toLowerCase().includes("javascript:")
    );
  }, "Format tautan tidak valid");

export const siteSectionSchema = z.object({
  brandName: z.string().min(1).max(120),
  brandFullName: z.string().min(1).max(160),
  branchSubtitle: z.string().min(1).max(120),
  branchPeriodLabel: z.string().min(1).max(80),
  logoUrl: safeUrlSchema,
  ogImageUrl: safeUrlSchema,
  siteUrl: safeUrlSchema,
  seoTitle: z.string().min(1).max(160),
  seoTitleTemplate: z.string().min(1).max(80),
  seoDescription: z.string().min(1).max(320),
  seoKeywords: z.array(z.string().min(1)).max(30),
  footerDescription: z.string().min(1).max(400),
  addressLabel: z.string().min(1).max(120),
  address: z.string().min(1).max(300),
  coordinates: z.string().min(1).max(120),
  phone: z.string().min(1).max(40),
  whatsappDigits: z.string().min(6).max(24),
  email: z.string().email(),
  copyrightText: z.string().min(1).max(200),
  portalLabel: z.string().min(1).max(80),
  channelsHeading: z.string().min(1).max(80),
  channelsDescription: z.string().min(1).max(300),
  skipToContentLabel: z.string().min(1).max(80),
});

export const navChildSchema = z.object({
  label: z.string().min(1).max(80),
  href: safeUrlSchema,
});

export const navItemSchema = z.object({
  label: z.string().min(1).max(60),
  href: safeUrlSchema,
  children: z.array(navChildSchema).optional(),
});

export const socialItemSchema = z.object({
  name: z.enum(["Facebook", "Instagram", "X", "LinkedIn", "YouTube"]),
  href: safeUrlSchema,
});

export const navigationSectionSchema = z.object({
  items: z.array(navItemSchema).min(1).max(10),
  headerCtaLabel: z.string().min(1).max(60),
  headerCtaHref: safeUrlSchema,
  mobileSecondaryLabel: z.string().min(1).max(80),
  mobileSecondaryHref: safeUrlSchema,
  sitemapHeading: z.string().min(1).max(60),
  sitemapLinks: z.array(navChildSchema).max(12),
  portalHeading: z.string().min(1).max(60),
  portalLinks: z.array(navChildSchema).max(12),
  socials: z.array(socialItemSchema).max(10),
  hashtags: z.array(z.string().min(1).max(50)).max(10),
});

export const heroPathwaySchema = z.object({
  id: z.enum(["graduate", "practitioner", "consultant"]),
  shortLabel: z.string().min(1).max(40),
  role: z.string().min(1).max(60),
  title: z.string().min(1).max(120),
  subtitle: z.string().min(1).max(320),
  actionText: z.string().min(1).max(60),
  actionHref: safeUrlSchema,
  badge: z.string().min(1).max(40),
  elevationLabel: z.string().min(1).max(60),
  azimuthLabel: z.string().min(1).max(40),
  datumLabel: z.string().min(1).max(40),
});

export const heroMetricSchema = z.object({
  count: z.number().finite().min(0).max(1000000),
  suffix: z.string().max(12),
  label: z.string().min(1).max(80),
});

export const heroSectionSchema = z.object({
  orgLabel: z.string().min(1).max(100),
  branchLabel: z.string().min(1).max(100),
  headline: z.string().min(1).max(160),
  description: z.string().min(1).max(500),
  primaryCtaLabel: z.string().min(1).max(80),
  primaryCtaHref: safeUrlSchema,
  secondaryCtaLabel: z.string().min(1).max(80),
  secondaryCtaHref: safeUrlSchema,
  pathwayLabel: z.string().min(1).max(80),
  characterImageUrl: safeUrlSchema,
  characterAlt: z.string().min(1).max(200),
  pathways: z.array(heroPathwaySchema).length(3),
  metrics: z.array(heroMetricSchema).min(1).max(6),
});

export const certificationTrackSchema = z.object({
  id: z.string().min(1).max(40),
  code: z.string().min(1).max(12),
  tabLabel: z.string().min(1).max(40),
  title: z.string().min(1).max(120),
  badge: z.string().min(1).max(40),
  minExp: z.string().min(1).max(60),
  credits: z.string().min(1).max(60),
  description: z.string().min(1).max(400),
  targetAudience: z.string().min(1).max(300),
  criteria: z.array(z.string().min(1)).min(1).max(10),
  documents: z.array(z.string().min(1)).min(1).max(10),
  majelisDuration: z.string().min(1).max(60),
  ctaText: z.string().min(1).max(80),
  ctaUrl: safeUrlSchema,
});

export const faipBenchmarkSchema = z.object({
  jenjang: z.string().min(1).max(12),
  label: z.string().min(1).max(40),
  skorFaip: z.number().finite().min(0).max(20000),
  pengalaman: z.number().finite().min(0).max(60),
  skpk: z.number().finite().min(0).max(2000),
});

export const supportPillarSchema = z.object({
  title: z.string().min(1).max(80),
  body: z.string().min(1).max(320),
});

export const servicesSectionSchema = z.object({
  heading: z.string().min(1).max(120),
  subheading: z.string().min(1).max(200),
  description: z.string().min(1).max(400),
  legalBasisLabel: z.string().min(1).max(40),
  checklistHeading: z.string().min(1).max(80),
  checklistCompleteMessage: z.string().min(1).max(260),
  documentsHeading: z.string().min(1).max(80),
  chartHeading: z.string().min(1).max(100),
  whatsappCtaLabel: z.string().min(1).max(80),
  tracks: z.array(certificationTrackSchema).min(1).max(8),
  faipBenchmarks: z.array(faipBenchmarkSchema).min(1).max(6),
  supportPillars: z.array(supportPillarSchema).min(1).max(6),
});

export const programItemSchema = z.object({
  id: z.string().min(1).max(60),
  category: z.string().min(1).max(60),
  title: z.string().min(1).max(140),
  lead: z.string().min(1).max(500),
  focusArea: z.string().min(1).max(60),
  focusDetail: z.string().min(1).max(100),
  subFocus: z.string().min(1).max(100),
  disciplines: z.array(z.string().min(1)).max(8),
  recommendations: z.array(z.string().min(1)).max(8),
  docUrl: safeUrlSchema,
  docLabel: z.string().min(1).max(60),
  image: safeUrlSchema,
  iconKey: z.enum(["droplets", "cpu", "lightbulb", "anchor"]),
});

export const programsSectionSchema = z.object({
  heading: z.string().min(1).max(120),
  subheading: z.string().min(1).max(200),
  description: z.string().min(1).max(400),
  secretariatCtaLabel: z.string().min(1).max(60),
  items: z.array(programItemSchema).min(1).max(8),
});

export const aboutEpochSchema = z.object({
  period: z.string().min(1).max(40),
  title: z.string().min(1).max(120),
  description: z.string().min(1).max(400),
  milestones: z.array(z.string().min(1)).max(6),
});

export const timelineItemSchema = z.object({
  period: z.string().min(1).max(40),
  title: z.string().min(1).max(120),
  description: z.string().min(1).max(400),
});

export const boardPersonSchema = z.object({
  role: z.string().max(80),
  name: z.string().min(1).max(120),
});

export const boardSectionSchema = z.object({
  heading: z.string().min(1).max(160),
  people: z.array(boardPersonSchema).min(1).max(30),
});

export const aboutSectionSchema = z.object({
  homeHeading: z.string().min(1).max(120),
  historyTitle: z.string().min(1).max(140),
  historyLead: z.string().min(1).max(400),
  historyParagraphs: z.array(z.string().min(1)).min(1).max(10),
  historyArchiveCtaLabel: z.string().min(1).max(80),
  timelineHeading: z.string().min(1).max(120),
  timelineSubtitle: z.string().min(1).max(260),
  epochs: z.array(aboutEpochSchema).min(1).max(6),
  timeline: z.array(timelineItemSchema).min(1).max(12),
  visionTitle: z.string().min(1).max(100),
  visionText: z.string().min(1).max(400),
  missionsHeading: z.string().min(1).max(80),
  missions: z.array(z.string().min(1)).min(1).max(8),
  visionCtaLabel: z.string().min(1).max(80),
  ethicsHeading: z.string().min(1).max(140),
  ethicsBody: z.string().min(1).max(400),
  boardTitle: z.string().min(1).max(160),
  boardPeriodNote: z.string().min(1).max(160),
  boardSkBadge: z.string().min(1).max(160),
  boardCtaLabel: z.string().min(1).max(80),
  boardSections: z.array(boardSectionSchema).min(1).max(20),
});

export const newsArticleSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().min(1).max(200),
  excerpt: z.string().min(1).max(600),
  date: z.string().min(1).max(80),
  category: z.string().min(1).max(60),
  author: z.string().max(100).optional().default(""),
  image: safeUrlSchema,
  link: safeUrlSchema,
});

export const newsSectionSchema = z.object({
  heading: z.string().min(1).max(120),
  subheading: z.string().min(1).max(200),
  readMoreLabel: z.string().min(1).max(80),
  secondaryCtaLabel: z.string().min(1).max(60),
  categories: z.array(z.string().min(1)).min(1).max(10),
  items: z.array(newsArticleSchema).min(1).max(40),
});

export const benefitPillarSchema = z.object({
  id: z.string().min(1).max(40),
  badge: z.string().min(1).max(40),
  title: z.string().min(1).max(80),
  headline: z.string().min(1).max(160),
  description: z.string().min(1).max(400),
  advantages: z.array(z.string().min(1)).min(1).max(8),
  iconKey: z.enum(["shield", "award", "briefcase", "trending"]),
});

export const benefitsSectionSchema = z.object({
  heading: z.string().min(1).max(120),
  subheading: z.string().min(1).max(200),
  description: z.string().min(1).max(400),
  ctaLabel: z.string().min(1).max(80),
  ctaHref: safeUrlSchema,
  comparisonHeading: z.string().min(1).max(100),
  comparisonSubheading: z.string().min(1).max(100),
  nonMemberTitle: z.string().min(1).max(100),
  nonMemberBody: z.string().min(1).max(320),
  memberTitle: z.string().min(1).max(100),
  memberBody: z.string().min(1).max(320),
  pillars: z.array(benefitPillarSchema).min(1).max(6),
});

export const agendaItemSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().min(1).max(240),
  date: z.string().min(1).max(100),
  category: z.string().min(1).max(60),
  mode: z.enum(["Online", "Offline", "Hybrid"]),
  location: z.string().min(1).max(260),
  image: safeUrlSchema,
  link: safeUrlSchema,
  accreditationLabel: z.string().min(1).max(60).default("SKPK Terakreditasi"),
});

export const agendaSectionSchema = z.object({
  heading: z.string().min(1).max(120),
  subheading: z.string().min(1).max(200),
  ctaLabel: z.string().min(1).max(60),
  categories: z.array(z.string().min(1)).min(1).max(10),
  items: z.array(agendaItemSchema).min(1).max(40),
});

export const partnerItemSchema = z.object({
  name: z.string().min(1).max(100),
  logo: safeUrlSchema,
  href: optionalSafeUrlSchema.transform((v) => v || "#"),
  category: z.string().min(1).max(60),
  shortCategory: z.string().min(1).max(24),
  width: z.number().int().min(16).max(2000).default(240),
  height: z.number().int().min(16).max(2000).default(120),
});

export const partnersSectionSchema = z.object({
  heading: z.string().min(1).max(120),
  subheading: z.string().min(1).max(200),
  categories: z.array(z.string().min(1)).min(1).max(10),
  items: z.array(partnerItemSchema).min(1).max(50),
});

export const documentItemSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().min(1).max(200),
  category: z.string().min(1).max(60),
  description: z.string().min(1).max(400),
  filesize: z.string().min(1).max(60),
  updatedAt: z.string().min(1).max(80),
  href: safeUrlSchema,
  isOfficialVerified: z.boolean(),
});

export const documentsSectionSchema = z.object({
  heading: z.string().min(1).max(120),
  subheading: z.string().min(1).max(200),
  description: z.string().min(1).max(400),
  searchPlaceholder: z.string().min(1).max(120),
  categories: z.array(z.string().min(1)).min(1).max(10),
  items: z.array(documentItemSchema).min(1).max(50),
});

export const pagesMetaSectionSchema = z.object({
  sejarahHeroTitle: z.string().min(1).max(140),
  visiMisiHeroTitle: z.string().min(1).max(140),
  visiMisiHeroSubtitle: z.string().min(1).max(260),
  backToHomeLabel: z.string().min(1).max(60),
  notFoundCode: z.string().min(1).max(40),
  notFoundTitle: z.string().min(1).max(120),
  notFoundDescription: z.string().min(1).max(320),
  errorTitle: z.string().min(1).max(120),
  errorDescription: z.string().min(1).max(320),
});

export const cmsSectionSchemas = {
  site: siteSectionSchema,
  navigation: navigationSectionSchema,
  hero: heroSectionSchema,
  services: servicesSectionSchema,
  programs: programsSectionSchema,
  about: aboutSectionSchema,
  news: newsSectionSchema,
  benefits: benefitsSectionSchema,
  agenda: agendaSectionSchema,
  partners: partnersSectionSchema,
  documents: documentsSectionSchema,
  pages_meta: pagesMetaSectionSchema,
} as const;

export type CmsSectionKey = keyof typeof cmsSectionSchemas;

export type CmsDataMap = {
  site: z.infer<typeof siteSectionSchema>;
  navigation: z.infer<typeof navigationSectionSchema>;
  hero: z.infer<typeof heroSectionSchema>;
  services: z.infer<typeof servicesSectionSchema>;
  programs: z.infer<typeof programsSectionSchema>;
  about: z.infer<typeof aboutSectionSchema>;
  news: z.infer<typeof newsSectionSchema>;
  benefits: z.infer<typeof benefitsSectionSchema>;
  agenda: z.infer<typeof agendaSectionSchema>;
  partners: z.infer<typeof partnersSectionSchema>;
  documents: z.infer<typeof documentsSectionSchema>;
  pages_meta: z.infer<typeof pagesMetaSectionSchema>;
};

export const CMS_SECTION_META: Array<{
  key: CmsSectionKey;
  title: string;
  description: string;
  group: "global" | "home" | "content" | "pages";
  adminOnly?: boolean;
}> = [
  { key: "site", title: "Identitas & SEO", description: "Nama brand, logo, alamat, kontak, koordinat, dan meta SEO", group: "global" },
  { key: "navigation", title: "Menu & Footer", description: "Navigasi header, dropdown, CTA, peta situs, sosmed, dan tagar", group: "global" },
  { key: "hero", title: "Hero & Karakter", description: "Headline utama, gambar karakter, 3 jalur profesi, dan 4 angka KPI", group: "home" },
  { key: "services", title: "Sertifikasi & FAIP", description: "5 jenjang sertifikasi, checklist mandiri, grafik FAIP, dan 3 pilar layanan", group: "home" },
  { key: "programs", title: "Program Kerja", description: "4 bidang kerja cabang 2024–2027 beserta gambar & rekomendasi", group: "home" },
  { key: "about", title: "Tentang & Pengurus", description: "Sejarah, linimasa, visi-misi, kode etik, dan seluruh struktur pengurus", group: "content" },
  { key: "news", title: "Warta & Berita", description: "Daftar rilis berita, kategori, penulis, gambar, dan tautan publikasi", group: "content" },
  { key: "benefits", title: "Manfaat Anggota", description: "4 pilar manfaat keanggotaan dan komparasi legalitas STRI", group: "home" },
  { key: "agenda", title: "Agenda & SKPK", description: "Jadwal webinar, rapat koordinasi, mode, lokasi/Zoom, dan akreditasi", group: "content" },
  { key: "partners", title: "Jejaring Mitra", description: "Logo, nama, sektor, tautan, dan ukuran seluruh mitra industri", group: "content" },
  { key: "documents", title: "Arsip Dokumen", description: "SK organisasi, regulasi UU/PP, panduan FAIP, dan tautan PDF", group: "content" },
  { key: "pages_meta", title: "Halaman Sistem", description: "Judul sub-halaman /tentang/*, pesan 404, dan batas error", group: "pages" },
];
