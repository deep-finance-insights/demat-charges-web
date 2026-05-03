// Last modified: 2026-05-03 21:05 IST

import { SITE_CANONICAL, SITE_ORIGIN } from "@/site-config";

export function RelatedRoadmapCta() {
  return (
    <section className="surface bg-gradient-to-br from-slate-900 via-brand to-brand-light p-10 text-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-4">
          <p className="text-xs uppercase tracking-[0.32em] text-white/70">
            Roadmap footprint
          </p>
          <h2 className="text-3xl font-semibold leading-tight">
            Room for neighbouring calculators lives right here.
          </h2>
          <p className="text-sm leading-relaxed text-white/85">
            Upcoming hybrids may cover mutual fund fee stacks, pledged collateral optimisation, or
            tax-aware rebalancing. Each inherits the subdirectory-safe asset strategy so Hostinger VPS
            + NGINX proxies stay deterministic.
          </p>
        </div>
        <div className="w-full max-w-sm space-y-4 rounded-3xl bg-white/10 p-6 backdrop-blur">
          <p className="text-sm font-semibold text-white">Hosting anchors</p>
          <ul className="space-y-3 text-sm text-white/80">
            <li>Canonical: {SITE_CANONICAL}</li>
            <li>WordPress corpus: {SITE_ORIGIN}</li>
            <li>Reverse proxy terminates TLS; PM2 binds Node privately.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
