"use client";

// Last modified: 2026-05-03 19:25 IST

import type { BrokerSegmentDetails, SegmentBreakdown } from "@/lib/types";
import { useMemo } from "react";

export function SegmentBreakdownTable({
  broker,
  breakdown,
}: {
  broker: string;
  breakdown: BrokerSegmentDetails;
}) {
  const rows = useMemo(() => {
    return Object.entries(breakdown).map(([segment, vals]) =>
      summarizeRow(segment, vals),
    );
  }, [breakdown]);

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-ink">Monthly segment totals</h3>
      <p className="text-sm text-ink-muted">
        Inspector for <span className="font-semibold text-ink">{broker}</span>. Values
        round to two decimals like the original dashboard.
      </p>
      <div className="overflow-x-auto rounded-3xl bg-white shadow-card ring-1 ring-slate-200">
        <table className="min-w-[860px] w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50">
            <tr className="text-left font-semibold text-ink-muted">
              <th className="px-4 py-3">Segment</th>
              <th className="px-4 py-3">Brokerage</th>
              <th className="px-4 py-3">STT/CTT</th>
              <th className="px-4 py-3">Txn</th>
              <th className="px-4 py-3">SEBI</th>
              <th className="px-4 py-3">Stamp</th>
              <th className="px-4 py-3">DP</th>
              <th className="px-4 py-3">GST</th>
              <th className="px-4 py-3">Monthly</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.segment} className="align-top hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-ink">{r.segment}</td>
                <td className="px-4 py-3">₹{r.brokerage}</td>
                <td className="px-4 py-3">₹{r.stt}</td>
                <td className="px-4 py-3">₹{r.txn}</td>
                <td className="px-4 py-3">₹{r.sebi}</td>
                <td className="px-4 py-3">₹{r.stamp}</td>
                <td className="px-4 py-3">₹{r.dp}</td>
                <td className="px-4 py-3">₹{r.gst}</td>
                <td className="px-4 py-3 font-semibold text-ink">₹{r.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function summarizeRow(segment: string, vals: SegmentBreakdown) {
  return {
    segment,
    brokerage: vals.brokerage.toFixed(2),
    stt: vals.stt.toFixed(2),
    txn: vals.txn.toFixed(2),
    sebi: vals.sebi.toFixed(2),
    stamp: vals.stamp.toFixed(2),
    dp: vals.dp.toFixed(2),
    gst: vals.gst.toFixed(2),
    total: vals.total.toFixed(2),
  };
}
