"use client";

// Last modified: 2026-05-03 20:05 IST

import { SEGMENTS_UI } from "@/lib/brokerage";
import type { UserTradingInputs } from "@/lib/types";

export function FilterPanel({
  inputs,
  merge,
}: {
  inputs: UserTradingInputs;
  merge: (partial: Partial<UserTradingInputs>) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
          Monthly activity
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          Turnover is in ₹; orders are count per month (mirrors the legacy app).
        </p>
      </div>

      <div className="space-y-4">
        {SEGMENTS_UI.map(({ prefix, label }) => (
          <details
            key={prefix}
            className="group rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200"
            open={
              prefix === "eq_delivery" ||
              prefix === "eq_intraday" ||
              prefix === "eq_futures" ||
              prefix === "eq_options"
            }
          >
            <summary className="cursor-pointer select-none text-sm font-semibold text-ink">
              {label}
            </summary>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <NumberField
                label="Buy turnover"
                suffix="₹/mo"
                value={Number(inputs[`${prefix}_buy` as keyof UserTradingInputs])}
                step={10000}
                name={`${prefix}-buy`}
                onChange={(n) =>
                  merge({
                    [`${prefix}_buy`]: n,
                  } as Partial<UserTradingInputs>)
                }
              />
              <NumberField
                label="Sell turnover"
                suffix="₹/mo"
                value={Number(inputs[`${prefix}_sell` as keyof UserTradingInputs])}
                step={10000}
                name={`${prefix}-sell`}
                onChange={(n) =>
                  merge({
                    [`${prefix}_sell`]: n,
                  } as Partial<UserTradingInputs>)
                }
              />
              <NumberField
                label="Orders"
                suffix="/ mo"
                value={Number(inputs[`${prefix}_orders` as keyof UserTradingInputs])}
                step={1}
                name={`${prefix}-orders`}
                onChange={(n) =>
                  merge({
                    [`${prefix}_orders`]: Math.floor(n),
                  } as Partial<UserTradingInputs>)
                }
              />
            </div>
          </details>
        ))}
      </div>

      <div className="h-px w-full bg-slate-200" />

      <div className="space-y-4">
        <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <input
            type="checkbox"
            className="mt-1 size-4 rounded border-slate-300 text-brand"
            checked={inputs.uses_mtf}
            onChange={(e) => merge({ uses_mtf: e.target.checked })}
          />
          <span>
            <span className="block text-sm font-semibold text-ink">
              I use MTF margin funding
            </span>
            <span className="mt-1 block text-sm text-ink-muted">
              Applies CSV `mtf_daily_pct` on your average funded book × 365.
            </span>
          </span>
        </label>

        <NumberField
          disabled={!inputs.uses_mtf}
          label="Average MTF funded amount"
          suffix="₹"
          value={inputs.avg_mtf_book}
          step={10000}
          name="avg-mtf-book"
          onChange={(n) => merge({ avg_mtf_book: n })}
        />

        <label className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
          <input
            type="checkbox"
            className="mt-1 size-4 rounded border-slate-300 text-brand"
            checked={inputs.needs_api}
            onChange={(e) => merge({ needs_api: e.target.checked })}
          />
          <span>
            <span className="block text-sm font-semibold text-ink">
              I need broker API access
            </span>
            <span className="mt-1 block text-sm text-ink-muted">
              Adds CSV `api_monthly` × 12 to compatible brokers.
            </span>
          </span>
        </label>

        <NumberField
          label="Call &amp; trade orders"
          suffix="/ year"
          value={inputs.call_trade_orders_year}
          step={1}
          name="call-trade-year"
          onChange={(n) => merge({ call_trade_orders_year: Math.floor(n) })}
        />
      </div>
    </div>
  );
}

function NumberField({
  label,
  suffix,
  value,
  step,
  disabled,
  name,
  onChange,
}: {
  label: string;
  suffix: string;
  value: number;
  step: number;
  disabled?: boolean;
  name: string;
  onChange: (next: number) => void;
}) {
  const id = `field-${name}`;

  return (
    <label className="block" htmlFor={id}>
      <span className="text-xs font-medium text-ink-muted">{label}</span>
      <div className="mt-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm ring-1 ring-transparent focus-within:border-brand focus-within:ring-brand/25">
        <input
          id={id}
          name={name}
          type="number"
          disabled={disabled}
          min={0}
          step={step}
          className="w-full bg-transparent text-sm font-semibold text-ink outline-none disabled:opacity-55"
          value={Number.isFinite(value) ? String(value) : "0"}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            onChange(Number.isFinite(parsed) ? parsed : 0);
          }}
        />
        <span className="shrink-0 text-xs text-ink-soft">{suffix}</span>
      </div>
    </label>
  );
}
