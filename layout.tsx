import Stripe from "stripe";
import { NextResponse } from "next/server";
import { CATALOG } from "@/lib/catalog";

// Creates a Stripe Checkout Session from the cart and returns its URL.
// Prices come from CATALOG (server-side), never from the request body.
// Set STRIPE_SECRET_KEY in your Vercel env to turn this on.

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json({ ok: false, error: "stripe_not_configured" }, { status: 503 });
  }

  let body: { items?: { sku?: string; qty?: number }[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad json" }, { status: 400 });
  }

  const items = Array.isArray(body?.items) ? body.items : [];
  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

  for (const it of items) {
    const c = it?.sku ? CATALOG[it.sku] : undefined;
    if (!c) continue;
    const qty = Math.max(1, Math.min(10, Number(it?.qty) || 1));
    line_items.push({
      quantity: qty,
      price_data: {
        currency: "usd",
        unit_amount: c.price * 100,
        product_data: { name: c.name, metadata: { sku: c.sku } },
      },
    });
  }

  if (!line_items.length) {
    return NextResponse.json({ ok: false, error: "empty cart" }, { status: 400 });
  }

  const origin = req.headers.get("origin") || new URL(req.url).origin;
  const stripe = new Stripe(key);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      customer_creation: "always",
      allow_promotion_codes: true,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?canceled=1`,
    });
    return NextResponse.json({ ok: true, url: session.url });
  } catch (e) {
    console.error("[checkout] stripe error", e);
    return NextResponse.json({ ok: false, error: "stripe_error" }, { status: 502 });
  }
}
