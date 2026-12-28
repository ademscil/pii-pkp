import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://piipkp.or.id";
  const lastModified = new Date();
  return [
    { url: `${base}/`, lastModified, changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/tentang/sejarah`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tentang/visi-misi`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tentang/struktur`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
