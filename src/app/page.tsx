// Last modified: 2026-05-03 19:35 IST

import fs from "node:fs";
import path from "node:path";
import { ComparisonWorkspace } from "@/components/ComparisonWorkspace";
import { CompactSiteNav } from "@/components/CompactSiteNav";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroSection } from "@/components/HeroSection";
import { NarrativeSections } from "@/components/NarrativeSections";
import { RelatedRoadmapCta } from "@/components/RelatedRoadmapCta";
import { parseBrokerCsv } from "@/lib/parseBrokers";
import type { BrokerRecord } from "@/lib/types";
import { SITE_CANONICAL, SITE_DESCRIPTION } from "@/site-config";

export const dynamic = "force-dynamic";

export default function Page() {
  let brokers: BrokerRecord[] = [];
  let loadIssue: string | null = null;

  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "brokers_v3.csv",
    );
    const raw = fs.readFileSync(filePath, "utf8");
    brokers = parseBrokerCsv(raw);
  } catch (err) {
    loadIssue =
      err instanceof Error
        ? err.message
        : "Unable to read bundled broker tariff CSV.";
  }

  const toolJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Demat Charges Comparison Calculator",
    url: SITE_CANONICAL,
    description: SITE_DESCRIPTION,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    isAccessibleForFree: true,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toolJsonLd) }}
      />
      <a
        href="#comparison-tool"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-lg bg-brand px-3 py-2 text-xs font-semibold text-white opacity-0 transition focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
      >
        Skip to calculator
      </a>
      <CompactSiteNav />
      <main className="relative mx-auto max-w-6xl space-y-10 px-4 pb-24 pt-6 md:space-y-12 md:px-6 lg:pb-28">
        <HeroSection />

        <ComparisonWorkspace brokers={brokers} loadIssue={loadIssue} />

        <NarrativeSections />

        <FaqAccordion />

        <RelatedRoadmapCta />

        <footer className="rounded-3xl border border-slate-200 bg-white p-8 text-xs text-ink-soft">
          <p>
            Built for subdirectory hosting ({SITE_CANONICAL}). Verify charges with each broker&apos;s official
            schedule before onboarding; GST and regulatory components evolve frequently.
          </p>
          <p className="mt-3">
            Data path:{' '}
            <code className="rounded-md bg-slate-100 px-2 py-0.5 font-mono">
              public/data/brokers_v3.csv
            </code>{' '}
            — editable without redeploying WordPress prose.
          </p>
        </footer>
      </main>
    </>
  );
}
