// Last modified: 2026-05-03 21:05 IST

export function CompactSiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="text-sm font-semibold text-ink">
          LetsThinkWise <span className="text-brand">· Tools</span>
        </div>
        <a
          href="#comparison-tool"
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-wide text-brand hover:bg-slate-50"
        >
          Jump to calculator
        </a>
      </div>
    </header>
  );
}
