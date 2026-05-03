"use client";

// Last modified: 2026-05-03 20:05 IST

import type { RankedBrokerRow } from "@/lib/types";

export function BrokerRecommendationCards({
  rows,
}: {
  rows: RankedBrokerRow[];
}) {
  if (!rows.length) {
    return (
      <div className="rounded-3xl bg-amber-50 p-8 text-center text-sm text-amber-900 ring-1 ring-amber-200">
        Nothing to compare yet—check your activity inputs.
      </div>
    );
  }

  const top = rows.slice(0, Math.min(3, rows.length));

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {top.map((row, idx) => (
        <article
          key={row.Broker}
          className="relative flex h-full flex-col rounded-3xl bg-gradient-to-b from-white to-slate-50 p-6 shadow-card ring-1 ring-slate-200"
        >
          <div className="inline-flex w-fit items-center rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
            #{idx + 1}
          </div>
          <h3 className="mt-4 text-lg font-semibold text-ink">{row.Broker}</h3>
          <p className="mt-2 min-h-[40px] text-sm text-ink-muted">{row.Tagline}</p>
          <p className="mt-3 text-sm text-ink-muted">
            <span className="font-semibold text-ink">Best for:</span>{" "}
            {row["Best for"]}
          </p>
          <p className="mt-4 text-2xl font-bold text-ink">
            ₹{row["Annual total cost"].toLocaleString("en-IN", { maximumFractionDigits: 0 })}{" "}
            <span className="text-base font-semibold text-ink-muted">/ year</span>
          </p>
          <p className="mt-3 text-sm text-ink-soft">{row.Notes}</p>
          <div className="mt-auto pt-6">
            <a
              href={row["Referral URL"]}
              rel="nofollow sponsored"
              className="inline-flex w-full items-center justify-center rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-light"
            >
              {row["Referral text"]}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
