"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export function CartDrawer() {
  const { items, isOpen, close, remove, total, count } = useCart();

  return (
    <div
      className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
    >
      {/* backdrop */}
      <div
        onClick={close}
        className={`absolute inset-0 bg-black/40 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* panel */}
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-white shadow-xl transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <h2 className="text-lg font-semibold">
            Your cart{count > 0 ? ` (${count})` : ""}
          </h2>
          <button onClick={close} aria-label="Close cart" className="text-2xl leading-none text-gray-400 hover:text-gray-700">
            &times;
          </button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <p className="mt-8 text-center text-sm text-gray-500">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.sku} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      Qty {item.qty} · ${item.price}
                    </p>
                  </div>
                  <button
                    onClick={() => remove(item.sku)}
                    className="text-sm text-gray-400 underline hover:text-gray-700"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-gray-100 px-5 py-4">
          <div className="mb-3 flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>${total}</span>
          </div>
          <Link
            href="/checkout"
            onClick={close}
            className={`block rounded-full px-5 py-3 text-center text-base font-semibold text-white transition ${
              items.length === 0
                ? "pointer-events-none bg-gray-300"
                : "bg-cart-500 hover:bg-cart-600"
            }`}
          >
            Checkout
          </Link>
        </footer>
      </aside>
    </div>
  );
}
