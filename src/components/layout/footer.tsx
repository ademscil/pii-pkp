"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { footerContent } from "@/data/site-content";
import { CopyButton } from "@/components/ui/copy-button";

const phonePlain = footerContent.phone.replace(/[^+\d]/g, "");

const socialIcons = {
  Facebook,
  Instagram,
  X: Twitter,
  Twitter,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export function Footer() {
  return (
    <footer
      id="kontak"
      aria-labelledby="footer-heading"
      className="border-t border-rule-strong bg-sunken text-ink"
    >
      <div className="container py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_0.9fr]">
          {/* Col 1: Brand & Official Secretariat */}
          <div className="space-y-6">
            <Link
              href="/#beranda"
              className="inline-flex items-center gap-3.5"
              aria-label="Persatuan Insinyur Indonesia Cabang Pangkalpinang - Kembali ke beranda"
            >
              <Image
                src="/logo-pii-black.png"
                alt="Logo PII Pangkalpinang"
                width={376}
                height={536}
                style={{ aspectRatio: "376 / 536" }}
                className="h-14 w-auto object-contain"
              />
              <div>
                <span className="block font-display text-lg font-bold text-ink">
                  Persatuan Insinyur Indonesia
                </span>
                <span className="block font-mono text-xs uppercase tracking-[0.14em] text-copper">
                  Cabang Kota Pangkalpinang
                </span>
              </div>
            </Link>

            <p className="max-w-lg text-sm leading-relaxed text-ink-secondary">
              Organisasi profesi keinsinyuran resmi di Ibukota Provinsi Kepulauan Bangka Belitung
              berlandaskan UU No. 11 Tahun 2014 dan PP No. 25 Tahun 2019.
            </p>

            <div className="flex items-start gap-2.5 border-t border-rule pt-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {footerContent.addressLabel}
                </h3>
                <p className="text-sm text-ink">{footerContent.address}</p>
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  02°08&apos;S · 106°07&apos;E · Kota Pangkalpinang
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <CopyButton
                value={footerContent.phone}
                label="Salin nomor WhatsApp"
                copiedLabel="Nomor disalin"
                showValue
              />
              <CopyButton
                value={footerContent.email}
                label="Salin alamat email"
                copiedLabel="Email disalin"
                showValue
              />
              <CopyButton
                value="https://piipkp.or.id"
                label="Salin tautan portal"
                copiedLabel="Tautan disalin"
              />
            </div>
          </div>

          {/* Col 2: Quick Navigation & Portals */}
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted border-b border-rule pb-2">
                Peta Situs
              </h3>
              <ul className="space-y-1 text-sm">
                {[
                  { label: "Beranda", href: "/" },
                  { label: "Sejarah PII", href: "/tentang/sejarah" },
                  { label: "Visi & Misi", href: "/tentang/visi-misi" },
                  { label: "Struktur Pengurus", href: "/tentang/struktur" },
                  { label: "Warta Keteknikan", href: "/#berita" },
                  { label: "Agenda SKPK", href: "/#agenda" },
                  { label: "Arsip Dokumen", href: "/#dokumen" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-ink-secondary transition-colors hover:text-copper sm:min-h-[36px]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted border-b border-rule pb-2">
                Portal Nasional
              </h3>
              <ul className="space-y-1 text-sm">
                {[
                  { label: "UPD Member / KTA", href: "https://updmember.pii.or.id/auth/register" },
                  { label: "SIMPoRE / FAIP", href: "https://simpore.pii.or.id/" },
                  { label: "Registrasi STRI", href: "https://registrasi.pii.or.id/layanan/sertifikasi" },
                  { label: "Layanan Advokasi", href: "https://www.pii.or.id/layanan/advokasi" },
                  { label: "Hubungi WhatsApp", href: `https://wa.me/${phonePlain.replace("+", "")}` },
                ].map((ext) => (
                  <li key={ext.href}>
                    <a
                      href={ext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-ink-secondary transition-colors hover:text-copper sm:min-h-[36px]"
                    >
                      <span>{ext.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 3: Channels & Tags */}
          <div className="space-y-5">
            <h2
              id="footer-heading"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted border-b border-rule pb-2"
            >
              Kanal Resmi
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Pantau jadwal seminar SKPK, kabar koordinasi regional Sumatera III, dan rilis resmi
              cabang melalui kanal media sosial terverifikasi.
            </p>
            <div className="flex flex-wrap gap-2">
              {footerContent.socials.map((social) => {
                const Icon = socialIcons[social.name as keyof typeof socialIcons];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-folio border border-rule bg-surface text-ink transition-colors hover:border-copper hover:text-copper"
                  >
                    {Icon ? <Icon className="h-[18px] w-[18px]" aria-hidden="true" /> : social.name[0]}
                  </a>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {footerContent.hashtags.map((tag) => (
                <CopyButton
                  key={tag}
                  value={tag}
                  label={`Salin tagar ${tag}`}
                  copiedLabel="Disalin"
                  showValue
                  className="min-h-[36px] px-2.5 py-1 text-[11px]"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-rule pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            © 2024–2027 Persatuan Insinyur Indonesia Cabang Kota Pangkalpinang. Hak cipta dilindungi.
          </p>
          <p className="font-mono text-[11px] text-ink-muted">
            Portal Resmi · piipkp.or.id
          </p>
        </div>
      </div>
    </footer>
  );
}
