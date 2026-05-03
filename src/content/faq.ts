// Last modified: 2026-05-03 21:05 IST

export interface FaqEntry {
  q: string;
  a: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    q: "Which broker is cheapest for intraday delivery rotation?",
    a:
      "Intraday segments lean on turnover-based brokerage plus STT/GST math. Enter realistic buy/sell turnover and monthly order counts—the ranked output surfaces compressed exchange transaction costs for your profile rather than declaring a universal winner.",
  },
  {
    q: "How do API fees or MTF change the ranking?",
    a:
      "Toggle broker API plus MTF assumptions in the left rail. APIs multiply CSV monthly tariffs by twelve; MTF annualizes CSV daily percentages against your average funded ledger balance.",
  },
  {
    q: "Do zero-rupee AMC brokers erase statutory drag?",
    a:
      "No. STT, GST on brokerage-linked components, and exchange levies typically dwarf AMC for active segments. AMC waivers help mostly buy-and-hold-heavy ledgers.",
  },
  {
    q: "Is this calculator investment advice?",
    a:
      "No. Confirm every charge on official circulars before acting. Taxes, slabs, CDSL versus NSDL, pledge flows, negotiated retail plans, and MTF ladders will diverge from bundled CSV placeholders.",
  },
  {
    q: "Can more calculators share this tools namespace?",
    a:
      "Yes. Routing stays under NGINX subdirectory paths so future calculators can slot beside this page without rewriting WordPress URLs.",
  },
];
