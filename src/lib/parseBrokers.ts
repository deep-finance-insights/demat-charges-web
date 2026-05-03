// Last modified: 2026-05-03 20:05 IST

import type { BrokerRecord } from "./types";

const TEXT_COLUMNS = new Set([
  "broker_name",
  "tagline",
  "referral_url",
  "referral_text",
  "best_for",
  "notes",
]);

/** Minimal CSV parser with quoted-field support so data can migrate to richer exports later. */
function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const c = line[i]!;
    if (c === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (c === "," && !inQuotes) {
      out.push(cur.trim());
      cur = "";
    } else {
      cur += c;
    }
  }
  out.push(cur.trim());
  return out.map((cell) =>
    cell.length >= 2 && cell.startsWith('"') && cell.endsWith('"')
      ? cell.slice(1, -1)
      : cell,
  );
}

function toNumber(raw: string): number {
  if (raw === "" || raw === undefined || raw === null) return 0;
  const n = Number(raw);
  return Number.isFinite(n) ? n : 0;
}

/** Parse CSV text into typed broker rows (legacy parity with pandas `pd.to_numeric(errors='coerce').fillna(0)`). */
export function parseBrokerCsv(csv: string): BrokerRecord[] {
  const lines = csv
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
  if (lines.length < 2) return [];

  const headers = parseCsvLine(lines[0]!);
  const rows: BrokerRecord[] = [];

  for (let li = 1; li < lines.length; li += 1) {
    const cells = parseCsvLine(lines[li]!);
    if (!cells.length || !cells[0]) continue;

    const row = {} as BrokerRecord;
    for (let ci = 0; ci < headers.length; ci += 1) {
      const key = headers[ci]!;
      const val = cells[ci] ?? "";
      row[key as keyof BrokerRecord] = TEXT_COLUMNS.has(key)
        ? val
        : toNumber(val);
    }
    rows.push(row);
  }

  return rows;
}
