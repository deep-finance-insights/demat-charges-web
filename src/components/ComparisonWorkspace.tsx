"use client";

// Last modified: 2026-05-03 19:59 IST

import { useCallback, useEffect, useMemo, useState } from "react";
import { BrokerRecommendationCards } from "@/components/BrokerRecommendationCards";
import { ComparisonResultsTable } from "@/components/ComparisonResultsTable";
import { FilterPanel } from "@/components/FilterPanel";
import { SegmentBreakdownTable } from "@/components/SegmentBreakdownTable";
import { computeRanking } from "@/lib/brokerage";
import { DEFAULT_TRADING_INPUTS } from "@/lib/defaultInputs";
import type { BrokerRecord, UserTradingInputs } from "@/lib/types";

export function ComparisonWorkspace({
  brokers,
  loadIssue,
}: {
  brokers: BrokerRecord[];
  loadIssue?: string | null;
}) {
  const [inputs, setInputs] = useState<UserTradingInputs>(DEFAULT_TRADING_INPUTS);
  const [selectedBroker, setSelectedBroker] = useState<string | null>(
    brokers[0]?.broker_name ?? null,
  );

  const mergeInputs = useCallback((partial: Partial<UserTradingInputs>) => {
    setInputs((prev) => {
      const next: UserTradingInputs = { ...prev };
      for (const key of Object.keys(partial) as (keyof UserTradingInputs)[]) {
        const value = partial[key];
        if (value !== undefined) {
          next[key] = value;
        }
      }
      return next;
    });
  }, []);

  const result = useMemo(
    () => computeRanking(brokers, inputs),
    [brokers, inputs],
  );

  useEffect(() => {
    const firstName = result.rankings[0]?.Broker;
    setSelectedBroker((prev) =>
      prev && result.rankings.some((row) => row.Broker === prev)
        ? prev
        : (firstName ?? null),
    );
  }, [result.rankings]);

  if (loadIssue) {
    return (
      <div className="surface border border-red-200 bg-red-50 p-8 text-red-900">
        <h2 className="text-xl font-semibold">We hit a snag loading tariff data.</h2>
        <p className="mt-2 text-sm leading-relaxed opacity-95">{loadIssue}</p>
      </div>
    );
  }

  if (!brokers.length) {
    return (
      <div className="surface bg-amber-50 p-8 text-center text-sm text-amber-950 ring-1 ring-amber-200">
        <p className="font-semibold">No brokers found in bundled CSV.</p>
        <p className="mt-2 opacity-95">
          Add rows to{' '}
          <code className="rounded-md bg-white/70 px-2 py-0.5 ring-1 ring-amber-200">
            public/data/brokers_v3.csv
          </code>{' '}
          (or swap in JSON later) then redeploy.
        </p>
      </div>
    );
  }

  const inspected = selectedBroker ? result.detailsByBroker[selectedBroker] : undefined;

  return (
    <section
      aria-label="Interactive demat comparison"
      id="comparison-tool"
      className="surface p-7 md:p-9"
    >
      <header className="flex flex-wrap items-start justify-between gap-4 pb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Live calculator · above the narrative
          </p>
          <h2 className="mt-2 text-3xl font-semibold text-ink">
            Tune your turnover, rerank brokers instantly.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Mirrors the retired Python reference engine: capped percentage brokerage,
            per-order pricing for derivatives options, AMC/API/MTF add-ons,
            annualized statutory stack, and downloadable CSV summaries.
          </p>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <aside className="rounded-3xl border border-slate-200 bg-slate-50/60 p-5">
          <FilterPanel
            inputs={inputs}
            merge={mergeInputs}
          />
        </aside>

        <div className="space-y-10">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-ink">Top recommendations</h3>
            <BrokerRecommendationCards rows={result.rankings} />
          </div>

          <ComparisonResultsTable rows={result.rankings} />

          <div className="space-y-3">
            <label className="block text-sm font-semibold text-ink" htmlFor="broker-breakdown">
              Inspect segment math
            </label>
            <select
              id="broker-breakdown"
              className="w-full max-w-md rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-ink shadow-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
              value={selectedBroker ?? ""}
              onChange={(e) => setSelectedBroker(e.target.value)}
            >
              {result.rankings.map((row) => (
                <option key={row.Broker} value={row.Broker}>
                  {row.Broker}
                </option>
              ))}
            </select>

            {inspected ? (
              <SegmentBreakdownTable broker={selectedBroker!} breakdown={inspected} />
            ) : (
              <p className="text-sm text-ink-muted">
                Select a broker to open the detailed monthly grid.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
