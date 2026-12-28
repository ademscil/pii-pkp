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
import { CopyButton } from "@/components/ui/copy-button";
import type { CmsDataMap } from "@/lib/cms-schema";

const socialIcons = {
  Facebook,
  Instagram,
  X: Twitter,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

interface FooterProps {
  site: CmsDataMap["site"];
  navigation: CmsDataMap["navigation"];
}

export function Footer({ site, navigation }: FooterProps) {
  return (
    <footer
      id="kontak"
      aria-labelledby="footer-heading"
      className="border-t border-rule-strong bg-sunken text-ink"
    >
      <div className="container py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_0.9fr]">
          <div className="space-y-6">
            <Link
              href="/#beranda"
              className="inline-flex items-center gap-3.5"
              aria-label={`${site.brandFullName} ${site.branchPeriodLabel} - Kembali ke beranda`}
            >
              <Image
                src={site.logoUrl}
                alt={`Logo ${site.brandName}`}
                width={376}
                height={536}
                style={{ aspectRatio: "376 / 536" }}
                className="h-14 w-auto object-contain"
              />
              <div>
                <span className="block font-display text-lg font-bold text-ink">
                  {site.brandFullName}
                </span>
                <span className="block font-mono text-xs uppercase tracking-[0.14em] text-copper">
                  {site.branchPeriodLabel}
                </span>
              </div>
            </Link>

            <p className="max-w-lg text-sm leading-relaxed text-ink-secondary">
              {site.footerDescription}
            </p>

            <div className="flex items-start gap-2.5 border-t border-rule pt-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-copper" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  {site.addressLabel}
                </h3>
                <p className="text-sm text-ink">{site.address}</p>
                <p className="font-mono text-xs text-ink-muted tabular-nums">
                  {site.coordinates}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <CopyButton
                value={site.phone}
                label="Salin nomor WhatsApp"
                copiedLabel="Nomor disalin"
                showValue
              />
              <CopyButton
                value={site.email}
                label="Salin alamat email"
                copiedLabel="Email disalin"
                showValue
              />
              <CopyButton
                value={site.siteUrl}
                label="Salin tautan portal"
                copiedLabel="Tautan disalin"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted border-b border-rule pb-2">
                {navigation.sitemapHeading}
              </h3>
              <ul className="space-y-1 text-sm">
                {navigation.sitemapLinks.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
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
                {navigation.portalHeading}
              </h3>
              <ul className="space-y-1 text-sm">
                {navigation.portalLinks.map((ext) => (
                  <li key={`${ext.label}-${ext.href}`}>
                    <a
                      href={ext.href}
                      target={ext.href.startsWith("http") ? "_blank" : undefined}
                      rel={ext.href.startsWith("http") ? "noopener noreferrer" : undefined}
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

          <div className="space-y-5">
            <h2
              id="footer-heading"
              className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted border-b border-rule pb-2"
            >
              {site.channelsHeading}
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              {site.channelsDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              {navigation.socials.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  <a
                    key={`${social.name}-${social.href}`}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-folio border border-rule bg-surface text-ink transition-colors hover:border-copper hover:text-copper"
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {navigation.hashtags.map((tag) => (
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
          <p className="tabular-nums">{site.copyrightText}</p>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span>{site.portalLabel}</span>
            <Link
              href="/login"
              className="text-ink-muted transition-colors hover:text-copper underline-offset-4 hover:underline"
            >
              CMS Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
