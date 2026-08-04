"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/track";

// Fires the Purchase pixel event exactly once when the success page loads.
export function PurchaseTracker({ value, currency }: { value?: number; currency?: string }) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    track("Purchase", { value, currency: currency || "USD" });
  }, [value, currency]);
  return null;
}
