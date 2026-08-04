import type { Addon } from "@/lib/addons";
import { AddToCartButton } from "./AddToCartButton";

// Upsell rack. Each card is its own add-to-cart SKU, so it stacks on top of
// the edition in the cart. Copy + list come from lib/addons.ts per edition.
export function AddonsSection({
  accent,
  addons,
  heading,
  sub,
}: {
  accent: string;
  addons: Addon[];
  heading: string;
  sub: string;
}) {
  return (
    <section className="border-y border-black/5 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold tracking-tight">{heading}</h2>
        <p className="mt-2 max-w-2xl text-ink/60">{sub}</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {addons.map((a) => (
            <div key={a.sku} className="flex flex-col rounded-2xl border border-black/10 p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{a.name}</h3>
                  <p className="mt-1 text-ink/60">{a.tagline}</p>
                </div>
                <span className="tabular whitespace-nowrap text-2xl font-bold" style={{ color: accent }}>
                  +${a.price}
                </span>
              </div>
              <ul className="mt-5 flex-1 space-y-2">
                {a.includes.map((line) => (
                  <li key={line} className="flex items-start gap-2.5 text-sm text-ink/70">
                    <span className="mt-0.5" style={{ color: accent }}>—</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <AddToCartButton sku={a.sku} name={a.name} price={a.price} label="Add to cart" accent={accent} full />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
