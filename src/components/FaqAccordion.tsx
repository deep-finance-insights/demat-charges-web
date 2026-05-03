// Last modified: 2026-05-03 21:05 IST

import { FAQ_ITEMS } from "@/content/faq";

export function FaqAccordion() {
  return (
    <section className="surface p-10" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight text-ink">
        Frequently asked demat comparison questions
      </h2>
      <div className="mt-8 space-y-4">
        {FAQ_ITEMS.map((item) => (
          <details
            key={item.q}
            className="rounded-2xl border border-slate-200 bg-slate-50/60 px-6 py-4"
          >
            <summary className="cursor-pointer text-base font-semibold text-ink">
              {item.q}
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{item.a}</p>
          </details>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ_ITEMS.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </section>
  );
}
