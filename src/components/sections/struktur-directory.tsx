"use client";

import { useState, useMemo } from "react";
import { Users, Search } from "lucide-react";
import type { CmsDataMap } from "@/lib/cms-schema";

interface StrukturDirectoryProps {
  sections: CmsDataMap["about"]["boardSections"];
}

export function StrukturDirectory({ sections }: StrukturDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState("Semua");

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sections
      .filter((sec) => selectedSection === "Semua" || sec.heading === selectedSection)
      .map((sec) => ({
        ...sec,
        people: q
          ? sec.people.filter(
              (p) =>
                p.name.toLowerCase().includes(q) ||
                p.role.toLowerCase().includes(q) ||
                sec.heading.toLowerCase().includes(q)
            )
          : sec.people,
      }))
      .filter((sec) => sec.people.length > 0);
  }, [query, selectedSection, sections]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 rounded-plate border border-rule bg-surface p-5 shadow-plate md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="struktur-search"
            name="strukturSearch"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cari nama atau jabatan pengurus"
            placeholder="Cari nama pengurus, jabatan, atau bidang..."
            className="min-h-[44px] w-full rounded-full border border-rule-strong bg-canvas pl-11 pr-4 text-base text-ink placeholder:text-ink-muted focus:border-copper sm:text-sm"
          />
        </div>

        <label
          htmlFor="struktur-unit-filter"
          className="flex items-center gap-2 text-xs font-mono text-ink-muted"
        >
          <span>Unit:</span>
          <select
            id="struktur-unit-filter"
            name="strukturUnit"
            value={selectedSection}
            onChange={(e) => setSelectedSection(e.target.value)}
            className="min-h-[44px] max-w-[260px] rounded-full border border-rule-strong bg-canvas px-4 py-2 text-base text-ink focus:border-copper sm:text-sm"
          >
            <option value="Semua">Semua Bidang ({sections.length})</option>
            {sections.map((sec) => (
              <option key={sec.heading} value={sec.heading}>
                {sec.heading}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredSections.length === 0 ? (
        <div className="rounded-plate border border-rule bg-surface p-10 text-center text-sm text-ink-muted">
          Tidak ditemukan pengurus yang cocok dengan filter saat ini.
        </div>
      ) : (
        <div className="space-y-10">
          {filteredSections.map((section) => (
            <div key={section.heading} className="space-y-4">
              <div className="flex items-center justify-between gap-4 border-b border-rule pb-3">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-ink">
                  <Users className="h-5 w-5 text-copper shrink-0" aria-hidden="true" />
                  <span>{section.heading}</span>
                </h2>
                <span className="rounded-full bg-copper-soft px-3 py-1 font-mono text-xs font-semibold text-copper tabular-nums shrink-0">
                  {section.people.length} orang
                </span>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {section.people.map((person, idx) => (
                  <li
                    key={`${section.heading}-${person.name}-${idx}`}
                    className="flex flex-col justify-center gap-1 rounded-folio border border-rule bg-surface p-4 shadow-sm"
                  >
                    <span className="font-display text-sm font-semibold text-ink sm:text-base">
                      {person.name || person.role}
                    </span>
                    {person.role && person.name && (
                      <span className="font-mono text-xs uppercase tracking-wider text-copper">
                        {person.role}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
