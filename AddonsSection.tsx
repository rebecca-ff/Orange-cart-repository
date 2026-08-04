"use client";

import { useState } from "react";
import type { SegmentId } from "@/lib/segments";

export function CaptureForm({
  segment,
  heading,
  sub,
  accent,
}: {
  segment: SegmentId;
  heading: string;
  sub: string;
  accent?: string;
}) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setState("loading");
    try {
      const res = await fetch("/api/capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ segment, email }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
      <h3 className="text-xl font-semibold">{heading}</h3>
      <p className="mt-1 text-ink/60">{sub}</p>

      {state === "done" ? (
        <p className="mt-4 font-medium" style={{ color: accent }}>
          You're on the list. Check your inbox.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full flex-1 rounded-full border border-black/15 bg-paper px-5 py-3 text-base focus:border-black/30 focus:outline-none"
          />
          <button
            type="submit"
            disabled={state === "loading"}
            style={accent ? { backgroundColor: accent } : undefined}
            className="rounded-full px-6 py-3 text-base font-semibold text-white transition hover:brightness-95 disabled:opacity-60"
          >
            {state === "loading" ? "…" : "Send it"}
          </button>
        </form>
      )}
      {state === "error" && <p className="mt-3 text-sm text-red-600">Something broke. Try again.</p>}
    </div>
  );
}
