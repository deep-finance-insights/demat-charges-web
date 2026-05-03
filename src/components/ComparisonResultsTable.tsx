"use client";

// Last modified: 2026-05-03 20:05 IST

import type { RankedBrokerRow } from "@/lib/types";

type DownloadRow = Omit<RankedBrokerRow, "Referral URL" | "Referral text">;

function toCsvDownload(rows: DownloadRow[]): string {
  const headers: (keyof DownloadRow)[] = [
    "Broker",
    "Tagline",
    "Best for",
    "Annual total cost",
    "Trading cost / year",
    "AMC",
    "API / year",
    "Call & trade / year",
    "MTF interest / year",
    "Notes",
  ];
  const esc = (v: string | number) => {
    const s = String(v);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const lines = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => esc(r[h])).join(",")),
  ];
  return lines.join("\n");
}

export function ComparisonResultsTable({
  rows,
}: {
  rows: RankedBrokerRow[];
}) {
  if (!rows.length) {
    return null;
  }

  const downloadable: DownloadRow[] = rows.map(
    ({
      Broker,
      Tagline,
      "Best for": bestFor,
      "Annual total cost": annual,
      "Trading cost / year": tc,
      AMC,
      "API / year": api,
      "Call & trade / year": ct,
      "MTF interest / year": mtf,
      Notes,
    }) => ({
      Broker,
      Tagline,
      "Best for": bestFor,
      "Annual total cost": annual,
      "Trading cost / year": tc,
      AMC,
      "API / year": api,
      "Call & trade / year": ct,
      "MTF interest / year": mtf,
      Notes,
    }),
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-ink">
          Full ranked comparison
        </h3>
        <DownloadCsvButton csv={toCsvDownload(downloadable)} />
      </div>

      <div className="overflow-x-auto rounded-3xl bg-white shadow-card ring-1 ring-slate-200">
        <table className="min-w-[880px] w-full divide-y divide-slate-100 text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50/95 backdrop-blur">
            <tr className="text-left font-semibold text-ink-muted">
              <th className="px-4 py-3">Broker</th>
              <th className="px-4 py-3">Annual total</th>
              <th className="px-4 py-3">Trading / yr</th>
              <th className="px-4 py-3">AMC</th>
              <th className="px-4 py-3">API / yr</th>
              <th className="px-4 py-3">C&amp;T / yr</th>
              <th className="px-4 py-3">MTF / yr</th>
              <th className="hidden px-4 py-3 lg:table-cell">Best for</th>
              <th className="hidden px-4 py-3 xl:table-cell">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((r) => (
              <tr key={r.Broker} className="align-top hover:bg-slate-50">
                <td className="px-4 py-3 font-semibold text-ink">{r.Broker}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  ₹{r["Annual total cost"].toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  ₹{r["Trading cost / year"].toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  ₹{r.AMC.toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  ₹{r["API / year"].toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  ₹{r["Call & trade / year"].toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  ₹{r["MTF interest / year"].toLocaleString("en-IN")}
                </td>
                <td className="hidden max-w-[220px] px-4 py-3 text-ink-muted lg:table-cell">
                  {r["Best for"]}
                </td>
                <td className="hidden max-w-[320px] px-4 py-3 text-ink-muted xl:table-cell">
                  {r.Notes}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-ink-soft">
        Numbers flow from tariff math layered on bundled CSV inputs—stamp duty
        slabs and exchange quirks may differ in live statements.
      </p>
    </div>
  );
}

function DownloadCsvButton({ csv }: { csv: string }) {
  return (
    <button
      type="button"
      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-brand hover:bg-slate-50"
      onClick={() => {
        const blob = new Blob([csv], {
          type: "text/csv;charset=utf-8",
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "demat_charges_comparison.csv";
        a.click();
        URL.revokeObjectURL(url);
      }}
    >
      Download CSV
    </button>
  );
}
