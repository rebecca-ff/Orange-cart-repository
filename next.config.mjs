"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { SEGMENT_ORDER, SEGMENTS, STORE } from "@/lib/segments";

export function Nav() {
  const { count, open } = useCart();
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-cart-500 text-sm text-white">◧</span>
          {STORE.name}
        </Link>
        <div className="hidden items-center gap-6 text-sm font-medium text-ink/60 sm:flex">
          {SEGMENT_ORDER.map((id) => (
            <Link key={id} href={`/${id}`} className="hover:text-ink">
              {SEGMENTS[id].edition}
            </Link>
          ))}
        </div>
        <button
          onClick={open}
          className="relative rounded-full border border-black/15 px-4 py-1.5 text-sm font-medium hover:border-black/30"
        >
          Cart
          {count > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-cart-500 text-xs font-semibold text-white">
              {count}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}
