"use client";

import { useCart } from "./CartProvider";
import { track } from "@/lib/track";

export function AddToCartButton({
  sku,
  name,
  price,
  label,
  accent,
  full,
}: {
  sku: string;
  name: string;
  price: number;
  label: string;
  accent?: string;
  full?: boolean;
}) {
  const { add } = useCart();
  return (
    <button
      onClick={() => {
        add({ sku, name, price });
        track("AddToCart", { value: price, currency: "USD", content_name: name });
      }}
      style={accent ? { backgroundColor: accent } : undefined}
      className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-sm transition hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        accent ? "" : "bg-cart-500"
      } ${full ? "w-full" : ""}`}
    >
      {label} — ${price}
    </button>
  );
}
