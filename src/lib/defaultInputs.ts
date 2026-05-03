// Last modified: 2026-05-03 19:25 IST

import type { UserTradingInputs } from "./types";

/** Defaults mirror legacy Python `trade_block(...)` starters. */
export const DEFAULT_TRADING_INPUTS: UserTradingInputs = {
  eq_delivery_buy: 100_000,
  eq_delivery_sell: 100_000,
  eq_delivery_orders: 4,
  eq_intraday_buy: 300_000,
  eq_intraday_sell: 300_000,
  eq_intraday_orders: 20,
  eq_futures_buy: 200_000,
  eq_futures_sell: 200_000,
  eq_futures_orders: 10,
  eq_options_buy: 50_000,
  eq_options_sell: 50_000,
  eq_options_orders: 20,
  currency_futures_buy: 0,
  currency_futures_sell: 0,
  currency_futures_orders: 0,
  currency_options_buy: 0,
  currency_options_sell: 0,
  currency_options_orders: 0,
  commodity_futures_buy: 0,
  commodity_futures_sell: 0,
  commodity_futures_orders: 0,
  commodity_options_buy: 0,
  commodity_options_sell: 0,
  commodity_options_orders: 0,
  uses_mtf: false,
  avg_mtf_book: 0,
  needs_api: false,
  call_trade_orders_year: 0,
};
