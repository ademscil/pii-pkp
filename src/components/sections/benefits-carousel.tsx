"use client";

import { useState } from "react";
import { Shield, Award, Briefcase, TrendingUp, Check, X, ArrowRight } from "lucide-react";
import type { CmsDataMap } from "@/lib/cms-schema";

const iconMap = {
  shield: Shield,
  award: Award,
  briefcase: Briefcase,
  trending: TrendingUp,
};

interface BenefitsCarouselProps {
  data: CmsDataMap["benefits"];
}

export function BenefitsCarousel({ data }: BenefitsCarouselProps) {
  const [activeTab, setActiveTab] = useState<string>(data.pillars[0]?.id ?? "");
  const active = data.pillars.find((p) => p.id === activeTab) ?? data.pillars[0];
  const ActiveIcon = iconMap[active.iconKey] ?? Shield;

  return (
    <section id="manfaat" aria-labelledby="manfaat-heading" className="bg-sunken py-20 sm:py-24">
      <div className="container space-y-12" data-reveal>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div className="space-y-3">
            <h2 id="manfaat-heading" className="text-section font-display font-bold text-ink">
              {data.heading}
            </h2>
            <p className="text-base font-medium text-copper">{data.subheading}</p>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {data.description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilar manfaat keanggotaan"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {data.pillars.map((item) => {
            const selected = item.id === active.id;
            const Icon = iconMap[item.iconKey] ?? Shield;
            return (
              <button
                key={item.id}
                id={`benefit-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`benefit-panel-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex min-h-[76px] items-center gap-3.5 rounded-plate border p-5 text-left transition-all ${
                  selected
                    ? "border-copper bg-copper-fill text-copper-on-fill shadow-plate"
                    : "border-rule bg-surface text-ink-secondary hover:border-copper hover:text-ink"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    selected ? "bg-white/15 text-amber-300" : "bg-copper-soft text-copper"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span
                    className={`block font-mono text-[11px] uppercase tracking-wider ${
                      selected ? "text-blue-100" : "text-ink-muted"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <span
                    className={`block font-display text-sm font-bold ${
                      selected ? "text-white" : "text-ink"
                    }`}
                  >
                    {item.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={`benefit-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`benefit-tab-${active.id}`}
          className="grid gap-8 lg:grid-cols-[1.25fr_1fr]"
        >
          <div className="rounded-plate border border-rule bg-surface p-7 shadow-plate sm:p-9 space-y-6">
            <div className="flex items-start gap-4">
              <span className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-copper-soft text-copper">
                <ActiveIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">
                {active.headline}
              </h3>
            </div>

            <p className="max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base">
              {active.description}
            </p>

            <ul className="space-y-3 border-t border-rule pt-5">
              {active.advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-3 text-sm text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-status-ok" aria-hidden="true" />
                  <span>{adv}</span>
                </li>
              ))}
            </ul>

            <a
              href={data.ctaHref}
              target={data.ctaHref.startsWith("http") ? "_blank" : undefined}
              rel={data.ctaHref.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-copper-fill px-6 py-3 text-sm font-semibold text-copper-on-fill shadow-plate transition-colors hover:bg-copper-hover"
            >
              <span>{data.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-col justify-between rounded-plate border border-rule bg-surface p-7 shadow-plate space-y-6">
            <div className="border-b border-rule pb-4">
              <h3 className="font-display text-lg font-bold text-ink">{data.comparisonHeading}</h3>
              <p className="font-mono text-xs text-ink-muted">{data.comparisonSubheading}</p>
            </div>

            <div className="space-y-4">
              <div className="rounded-folio bg-status-err-soft p-4 space-y-1.5">
                <p className="flex items-center gap-2 text-sm font-semibold text-status-err">
                  <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{data.nonMemberTitle}</span>
                </p>
                <p className="pl-6 text-xs leading-relaxed text-ink-secondary">
                  {data.nonMemberBody}
                </p>
              </div>

              <div className="rounded-folio bg-status-ok-soft p-4 space-y-1.5">
                <p className="flex items-center gap-2 text-sm font-semibold text-status-ok">
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{data.memberTitle}</span>
                </p>
                <p className="pl-6 text-xs leading-relaxed text-ink-secondary">
                  {data.memberBody}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
