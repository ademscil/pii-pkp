"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";

const faipData = [
  { jenjang: "IPP", label: "Pratama (IPP)", skorFaip: 600, pengalaman: 3, skpk: 0 },
  { jenjang: "IPM", label: "Madya (IPM)", skorFaip: 1200, pengalaman: 8, skpk: 50 },
  { jenjang: "IPU", label: "Utama (IPU)", skorFaip: 3000, pengalaman: 15, skpk: 100 },
];

interface FaipBenchmarkChartProps {
  activeTrackId: string;
}

export function FaipBenchmarkChart({ activeTrackId }: FaipBenchmarkChartProps) {
  const highlighted = activeTrackId.toUpperCase();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule pb-2">
        <h3 className="font-display text-sm font-semibold text-ink">
          Ambang Skor FAIP Minimum per Jenjang
        </h3>
        <span className="font-mono text-xs text-ink-muted tabular-nums">
          IPP 600 · IPM 1.200 · IPU 3.000
        </span>
      </div>

      <div className="h-[220px] w-full" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={faipData} margin={{ top: 10, right: 12, left: -10, bottom: 4 }}>
            <CartesianGrid
              stroke="var(--border-hairline)"
              strokeDasharray="3 3"
              vertical={false}
            />
            <XAxis
              dataKey="jenjang"
              tick={{ fill: "var(--ink-secondary)", fontSize: 12, fontFamily: "var(--font-mono)" }}
              axisLine={{ stroke: "var(--border-strong)" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "var(--ink-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "color-mix(in oklab, var(--accent-copper) 10%, transparent)" }}
              contentStyle={{
                backgroundColor: "var(--surface-elevated)",
                border: "1px solid var(--border-strong)",
                borderRadius: "2px",
                color: "var(--ink-primary)",
                fontSize: "12px",
                fontFamily: "var(--font-mono)",
              }}
              labelStyle={{ color: "var(--accent-copper)", fontWeight: 600 }}
              formatter={(value) => {
                const raw = Array.isArray(value) ? value[0] : value;
                const num = Number(raw ?? 0);
                return [`${Number.isFinite(num) ? num.toLocaleString("id-ID") : String(raw ?? "")} poin`, "Skor FAIP"];
              }}
            />
            <Bar dataKey="skorFaip" radius={[2, 2, 0, 0]} maxBarSize={56}>
              {faipData.map((entry) => {
                const isSelected = entry.jenjang === highlighted;
                return (
                  <Cell
                    key={entry.jenjang}
                    fill={
                      isSelected
                        ? "var(--accent-copper-fill)"
                        : "var(--accent-steel)"
                    }
                    fillOpacity={isSelected ? 1 : 0.65}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Accessible tabular summary for screen readers & keyboard users */}
      <table className="w-full border-collapse text-left font-mono text-xs tabular-nums">
        <caption className="sr-only">
          Perbandingan ambang minimum skor FAIP dan pengalaman kerja untuk sertifikasi IPP, IPM, dan IPU
        </caption>
        <thead>
          <tr className="border-b border-rule text-ink-muted">
            <th scope="col" className="py-1.5 pr-2 font-medium">Jenjang</th>
            <th scope="col" className="py-1.5 px-2 font-medium text-right">Min. FAIP</th>
            <th scope="col" className="py-1.5 pl-2 font-medium text-right">Pengalaman</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule text-ink-secondary">
          {faipData.map((row) => (
            <tr
              key={row.jenjang}
              className={row.jenjang === highlighted ? "text-copper font-semibold" : ""}
            >
              <th scope="row" className="py-1.5 pr-2 font-medium">{row.label}</th>
              <td className="py-1.5 px-2 text-right">{row.skorFaip.toLocaleString("id-ID")}</td>
              <td className="py-1.5 pl-2 text-right">≥ {row.pengalaman} thn</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
