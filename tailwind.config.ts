"use client";

import { useCart } from "./CartProvider";
import { recommendedAddons } from "@/lib/addons";
import { track } from "@/lib/track";

// Pre-purchase upsell rack shown on the checkout page. Surfaces the tools +
// consultation add-ons the buyer can stack into the same order, one click each.
export function OrderBump() {
  const { items, add } = useCart();
  const inCart = items.map((i) => i.sku);
  const suggestions = recommendedAddons(inCart);

  if (suggestions.length === 0) return null;

  return (
    <div className="mt-8 rounded-2xl border border-cart-200 bg-cart-50 p-5 sm:p-6">
      <h2 className="text-lg font-semibold">Add before you check out</h2>
      <p className="mt-1 text-sm text-ink/60">
        Bolt on the tools and consults that pair with your order — one click, same checkout.
      </p>
      <div className="mt-4 space-y-3">
        {suggestions.map((a) => (
          <div
            key={a.sku}
            className="flex items-center justify-between gap-4 rounded-xl border border-black/10 bg-white px-4 py-3"
          >
            <div className="min-w-0">
              <p className="font-medium leading-tight">{a.name}</p>
              <p className="mt-0.5 text-xs text-ink/55">{a.tagline}</p>
            </div>
            <button
              onClick={() => {
                add({ sku: a.sku, name: a.name, price: a.price });
                track("AddToCart", { value: a.price, currency: "USD", content_name: a.name });
              }}
              className="shrink-0 rounded-full bg-cart-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cart-600"
            >
              + Add ${a.price}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
