// Last modified: 2026-05-03 19:25 IST

import type {
  BrokerRecord,
  BrokerSegmentDetails,
  RankedBrokerRow,
  SegmentBreakdown,
  SegmentPrefix,
  UserTradingInputs,
} from "./types";

export function brokerage(
  turnover: number,
  percent: number,
  cap: number,
): number {
  if (turnover <= 0) return 0;
  const b = (turnover * percent) / 100;
  return cap > 0 ? Math.min(b, cap) : b;
}

export function perOrderCharge(orders: number, charge: number): number {
  return Math.max(0, orders) * charge;
}

export function gstAmount(
  brokerageAmt: number,
  exchTxn: number,
  sebiFee: number,
  dpCharge: number,
): number {
  return 0.18 * (brokerageAmt + exchTxn + sebiFee + dpCharge);
}

function num(row: BrokerRecord, key: string): number {
  const v = row[key];
  return typeof v === "number" && Number.isFinite(v) ? v : 0;
}

function str(row: BrokerRecord, key: string): string {
  const v = row[key];
  return typeof v === "string" ? v : "";
}

/**
 * Mirrors `calc_segment(...)` from the legacy Python reference app.
 * Statutory totals treat `stt` as STT / CTT per segment naming used in CSV.
 */
export function calcSegment(
  turnoverBuy: number,
  turnoverSell: number,
  orders: number,
  broker: BrokerRecord,
  prefix: SegmentPrefix,
  dpOnSell: boolean,
): SegmentBreakdown {
  const totalTurnover = turnoverBuy + turnoverSell;
  const brokerageAmt = prefix.endsWith("options")
    ? perOrderCharge(orders, num(broker, `${prefix}_per_order`))
    : brokerage(
        totalTurnover,
        num(broker, `${prefix}_brokerage_pct`),
        num(broker, `${prefix}_brokerage_cap`),
      );

  const stt =
    (turnoverBuy * num(broker, `${prefix}_stt_buy_pct`)) / 100 +
    (turnoverSell * num(broker, `${prefix}_stt_sell_pct`)) / 100;
  const txn = (totalTurnover * num(broker, `${prefix}_txn_pct`)) / 100;
  const sebi = (totalTurnover * num(broker, `${prefix}_sebi_pct`)) / 100;
  const stamp =
    (turnoverBuy * num(broker, `${prefix}_stamp_buy_pct`)) / 100;
  const dp =
    dpOnSell && turnoverSell > 0 ? num(broker, "dp_charge_per_isin") : 0;
  const gst = gstAmount(brokerageAmt, txn, sebi, dp);
  const total =
    brokerageAmt + stt + txn + sebi + stamp + dp + gst;

  return {
    brokerage: brokerageAmt,
    stt,
    txn,
    sebi,
    stamp,
    dp,
    gst,
    total,
  };
}

const SEGMENT_DEFS: { prefix: SegmentPrefix; label: string; dpOnSell: boolean }[] =
  [
    { prefix: "eq_delivery", label: "Equity delivery", dpOnSell: true },
    { prefix: "eq_intraday", label: "Equity intraday", dpOnSell: false },
    { prefix: "eq_futures", label: "Equity futures", dpOnSell: false },
    { prefix: "eq_options", label: "Equity options", dpOnSell: false },
    {
      prefix: "currency_futures",
      label: "Currency futures",
      dpOnSell: false,
    },
    {
      prefix: "currency_options",
      label: "Currency options",
      dpOnSell: false,
    },
    {
      prefix: "commodity_futures",
      label: "Commodity futures",
      dpOnSell: false,
    },
    {
      prefix: "commodity_options",
      label: "Commodity options",
      dpOnSell: false,
    },
  ];

function segmentMonthlyInputs(inp: UserTradingInputs, prefix: SegmentPrefix) {
  const buyKey = `${prefix}_buy` as keyof UserTradingInputs;
  const sellKey = `${prefix}_sell` as keyof UserTradingInputs;
  const orderKey = `${prefix}_orders` as keyof UserTradingInputs;
  return {
    turnoverBuy: Number(inp[buyKey]) || 0,
    turnoverSell: Number(inp[sellKey]) || 0,
    orders: Number(inp[orderKey]) || 0,
  };
}

export function computeRanking(
  brokers: BrokerRecord[],
  inp: UserTradingInputs,
): {
  rankings: RankedBrokerRow[];
  detailsByBroker: Record<string, BrokerSegmentDetails>;
} {
  const rows: RankedBrokerRow[] = [];
  const detailsByBroker: Record<string, BrokerSegmentDetails> = {};

  const usesMtf = Boolean(inp.uses_mtf);

  for (const broker of brokers) {
    const segs: BrokerSegmentDetails = {};
    for (const { prefix, label, dpOnSell } of SEGMENT_DEFS) {
      const { turnoverBuy, turnoverSell, orders } = segmentMonthlyInputs(
        inp,
        prefix,
      );
      segs[label] = calcSegment(
        turnoverBuy,
        turnoverSell,
        orders,
        broker,
        prefix,
        dpOnSell,
      );
    }

    const annualTradingCost =
      Object.values(segs).reduce((a, v) => a + v.total, 0) * 12;
    const annualAmc = num(broker, "demat_amc");
    const annualApi = inp.needs_api ? num(broker, "api_monthly") * 12 : 0;
    const annualCallTrade =
      num(broker, "call_and_trade_fee") *
      Number(inp.call_trade_orders_year || 0);
    const annualMtf = usesMtf
      ? (Number(inp.avg_mtf_book || 0) * (num(broker, "mtf_daily_pct") / 100)) *
        365
      : 0;

    const total =
      num(broker, "account_opening_fee") +
      annualTradingCost +
      annualAmc +
      annualApi +
      annualCallTrade +
      annualMtf;

    const name = str(broker, "broker_name");
    detailsByBroker[name] = segs;

    rows.push({
      Broker: name,
      Tagline: str(broker, "tagline"),
      "Best for": str(broker, "best_for"),
      "Annual total cost": round2(total),
      "Trading cost / year": round2(annualTradingCost),
      AMC: round2(annualAmc),
      "API / year": round2(annualApi),
      "Call & trade / year": round2(annualCallTrade),
      "MTF interest / year": round2(annualMtf),
      "Referral URL": str(broker, "referral_url"),
      "Referral text": str(broker, "referral_text"),
      Notes: str(broker, "notes"),
    });
  }

  rows.sort((a, b) => a["Annual total cost"] - b["Annual total cost"]);

  return { rankings: rows, detailsByBroker };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export const SEGMENTS_UI = SEGMENT_DEFS.map((s) => ({
  prefix: s.prefix,
  label: s.label,
}));
