// Last modified: 2026-05-03 19:25 IST

/** Row from `brokers_v3.csv`; numeric columns are numbers after normalization. */
export type BrokerRecord = Record<string, string | number> & {
  broker_name: string;
  tagline: string;
  referral_url: string;
  referral_text: string;
  best_for: string;
  notes: string;
};

export type SegmentPrefix =
  | "eq_delivery"
  | "eq_intraday"
  | "eq_futures"
  | "eq_options"
  | "currency_futures"
  | "currency_options"
  | "commodity_futures"
  | "commodity_options";

/** Monthly activity inputs (mirrors Python sidebar `locals()` keys). */
export interface UserTradingInputs extends Record<string, number | boolean> {
  eq_delivery_buy: number;
  eq_delivery_sell: number;
  eq_delivery_orders: number;
  eq_intraday_buy: number;
  eq_intraday_sell: number;
  eq_intraday_orders: number;
  eq_futures_buy: number;
  eq_futures_sell: number;
  eq_futures_orders: number;
  eq_options_buy: number;
  eq_options_sell: number;
  eq_options_orders: number;
  currency_futures_buy: number;
  currency_futures_sell: number;
  currency_futures_orders: number;
  currency_options_buy: number;
  currency_options_sell: number;
  currency_options_orders: number;
  commodity_futures_buy: number;
  commodity_futures_sell: number;
  commodity_futures_orders: number;
  commodity_options_buy: number;
  commodity_options_sell: number;
  commodity_options_orders: number;
  uses_mtf: boolean;
  avg_mtf_book: number;
  needs_api: boolean;
  call_trade_orders_year: number;
}

export interface SegmentBreakdown {
  brokerage: number;
  stt: number;
  txn: number;
  sebi: number;
  stamp: number;
  dp: number;
  gst: number;
  total: number;
}

export type BrokerSegmentDetails = Record<string, SegmentBreakdown>;

/** One ranked row aligned with legacy Python `results` dataframe. */
export interface RankedBrokerRow {
  Broker: string;
  Tagline: string;
  "Best for": string;
  "Annual total cost": number;
  "Trading cost / year": number;
  AMC: number;
  "API / year": number;
  "Call & trade / year": number;
  "MTF interest / year": number;
  "Referral URL": string;
  "Referral text": string;
  Notes: string;
}
