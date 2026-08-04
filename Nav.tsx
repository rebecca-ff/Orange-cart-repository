import Link from "next/link";
import type { CSSProperties } from "react";
import type { Segment } from "@/lib/segments";
import { CORE, PROOF, SEGMENT_ORDER, SEGMENTS, VAULT } from "@/lib/segments";
import { AddToCartButton } from "./AddToCartButton";
import { AddonsSection } from "./AddonsSection";
import { addonsFor } from "@/lib/addons";
import { CaptureForm } from "./CaptureForm";

const ADDON_INTRO: Record<string, { heading: string; sub: string }> = {
  brands: {
    heading: "Add-ons",
    sub: "Done-with-you pieces that bolt onto your edition. Add any to your cart — we handle the setup.",
  },
  agencies: {
    heading: "Add-ons",
    sub: "Done-with-you pieces that bolt onto your edition. Add any to your cart — we handle the setup.",
  },
  creators: {
    heading: "Go from approved to earning",
    sub: "Inspiration and connections to move from qualifying as an affiliate to $10–30k/month in commission, retainers, and bonuses.",
  },
};

// One reusable landing page. Each of the three pipelines (brands / creators /
// agencies) renders this with its own Segment. Same spine — proof, core, vault
// — with the edition's own headline, tailored chapter, price, and accent color.
export function LandingPage({ segment }: { segment: Segment }) {
  const others = SEGMENT_ORDER.filter((id) => id !== segment.id);
  const accentVars = { ["--accent" as string]: segment.accent } as CSSProperties;

  return (
    <main style={accentVars}>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cart-50 to-paper" />
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--accent)]">
            {segment.eyebrow} · {segment.edition} Edition
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            {segment.headline}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/70">{segment.subhead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <AddToCartButton
              sku={segment.sku}
              name={segment.product}
              price={segment.price}
              label={segment.ctaLabel}
              accent={segment.accent}
            />
            <span className="text-sm text-ink/50">One-time · lifetime updates · includes the Vault</span>
          </div>
          <p className="mt-10 font-mono text-sm uppercase tracking-widest text-ink/40">
            {segment.tagline}
          </p>
        </div>
      </section>

      {/* Proof band */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
            {PROOF.stats.map((s) => (
              <div key={s.label}>
                <div className="tabular text-3xl font-bold text-[color:var(--accent)]">{s.value}</div>
                <div className="mt-1 text-sm leading-snug text-paper/70">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-paper/80">{PROOF.caption}</p>
        </div>
      </section>

      {/* The 8-part core */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold tracking-tight">The system, in eight parts</h2>
        <p className="mt-2 text-ink/60">Every edition includes the full core. Same machine, whichever seat you're in.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE.map((c) => (
            <div key={c.n} className="rounded-2xl border border-black/10 bg-white p-6 transition hover:shadow-sm">
              <div className="font-mono text-sm text-[color:var(--accent)]">{c.n}</div>
              <h3 className="mt-2 font-semibold">{c.title}</h3>
              <p className="mt-1.5 text-sm text-ink/60">{c.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tailored chapter */}
      <section className="border-y border-black/5 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-[color:var(--accent)]">
            {segment.edition} Edition
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">{segment.tailoredTitle}</h2>
          <p className="mt-2 max-w-2xl text-ink/60">
            The one chapter that's only in your edition — the core system, aimed straight at your seat.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {segment.tailored.map((t) => (
              <div key={t.title} className="flex gap-4">
                <span className="mt-1 text-[color:var(--accent)]">—</span>
                <div>
                  <h3 className="font-semibold">{t.title}</h3>
                  <p className="mt-1 text-sm text-ink/60">{t.blurb}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl bg-paper p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-ink/40">Your 90-day plan</div>
            <p className="mt-2 text-ink/80">{segment.ninetyDay}</p>
          </div>
        </div>
      </section>

      {/* The Vault */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold tracking-tight">The Vault</h2>
        <p className="mt-2 text-ink/60">Nine working templates, included with every edition. Not a reading list — files you run.</p>
        <div className="mt-8 divide-y divide-black/5 rounded-2xl border border-black/10 bg-white">
          {VAULT.map((v, i) => (
            <div key={v.title} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="flex items-center gap-4">
                <span className="tabular font-mono text-sm text-ink/30">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium sm:text-base">{v.title}</span>
              </div>
              <span className="rounded-full border border-black/10 px-2.5 py-0.5 font-mono text-xs uppercase text-ink/50">
                {v.fmt}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Add-ons — per edition */}
      <AddonsSection
        accent={segment.accent}
        addons={addonsFor(segment.id)}
        heading={ADDON_INTRO[segment.id].heading}
        sub={ADDON_INTRO[segment.id].sub}
      />

      {/* Pricing / CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div
          className="rounded-3xl border p-8 sm:p-12"
          style={{ borderColor: segment.accent, backgroundColor: "color-mix(in srgb, " + segment.accent + " 6%, white)" }}
        >
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{segment.edition} Edition</h2>
              <p className="mt-2 text-ink/60">The 8-part core, your tailored chapter, the 90-day plan, and the full Vault.</p>
              <p className="tabular mt-4 text-5xl font-bold">
                ${segment.price}
                <span className="ml-2 text-base font-normal text-ink/50">once</span>
              </p>
            </div>
            <AddToCartButton
              sku={segment.sku}
              name={segment.product}
              price={segment.price}
              label={segment.ctaLabel}
              accent={segment.accent}
            />
          </div>
        </div>
      </section>

      {/* Capture pipeline */}
      <section className="mx-auto max-w-3xl px-5 pb-20">
        <CaptureForm
          segment={segment.id}
          heading={segment.captureHeading}
          sub={segment.captureSub}
          accent={segment.accent}
        />
      </section>

      {/* Cross-links to the other two editions */}
      <section className="border-t border-black/5">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-ink/40">Different seat? Try</p>
          <div className="mt-4 flex flex-wrap gap-4">
            {others.map((id) => (
              <Link
                key={id}
                href={`/${id}`}
                className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-medium transition hover:border-black/30"
              >
                {SEGMENTS[id].edition} Edition · ${SEGMENTS[id].price} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
