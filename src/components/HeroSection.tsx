// Last modified: 2026-05-03 20:05 IST

import { IconShield } from "@/components/icons";
import { SITE_ORIGIN } from "@/site-config";

export function HeroSection() {
  return (
    <section
      aria-labelledby="demat-tool-title"
      className="surface relative overflow-hidden p-8 md:p-10"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_circle_at_-10%_-10%,rgba(56,189,248,0.12),transparent_58%),linear-gradient(to_bottom,rgba(11,61,145,0.08),transparent_45%)]" />
      <div className="relative flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Transparent finance tools
          </p>
          <h1
            id="demat-tool-title"
            className="text-balance text-3xl font-semibold tracking-tight text-ink md:text-5xl md:leading-tight"
          >
            Compare Demat Charges & Estimate Your Annual Broker Bill
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-ink-muted md:text-[17px]">
            Rank brokers for your turnover, AMC, statutory charges (STT/GST/etc.),
            API fees, MTF interest, call-and-trade, and segment mix—based on{" "}
            <span className="font-medium text-ink">local tariff data</span> you control.
          </p>
        </div>

        <div className="flex flex-col gap-3 md:w-[320px]">
          <a
            href={SITE_ORIGIN}
            className="rounded-2xl bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white shadow-[0_10px_34px_-16px_rgb(31,63,245)] transition hover:-translate-y-0.5"
          >
            Back to LetsThinkWise
          </a>
          <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <IconShield className="mt-0.5 h-6 w-6 shrink-0 text-brand-light" />
            <p className="text-sm leading-relaxed text-ink-muted">
            This page is crawlable SEO content plus the calculator on{" "}
            <span className="font-semibold text-ink">one URL</span>—no third-party iframe.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
