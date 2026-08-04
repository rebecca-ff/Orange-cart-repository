import Stripe from "stripe";
import { NextResponse } from "next/server";
import { buildDeliveryEmail } from "@/lib/email";

// Stripe webhook → sends the delivery email on a completed purchase.
// Point a Stripe webhook at /api/webhook for the event
// `checkout.session.completed`, then set these env vars in Vercel:
//   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, RESEND_API_KEY, EMAIL_FROM,
//   NEXT_PUBLIC_SITE_URL, EMAIL_TOOLKIT_URL (link to the toolkit zip),
//   EMAIL_VAULT_URL (optional).
// If email isn't configured yet, the route still 200s so Stripe stays happy —
// the /checkout/success page already shows the downloads in-browser.

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  const whSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!key || !whSecret) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 200 });
  }

  const stripe = new Stripe(key);
  const sig = req.headers.get("stripe-signature") || "";
  const raw = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, whSecret);
  } catch (e) {
    console.error("[webhook] signature verify failed", e);
    return NextResponse.json({ ok: false, error: "bad_signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    try {
      const full = await stripe.checkout.sessions.retrieve(session.id, {
        expand: ["line_items.data.price.product"],
      });
      const email = full.customer_details?.email;
      const skus: string[] = [];
      for (const li of full.line_items?.data ?? []) {
        const product = li.price?.product;
        const sku =
          product && typeof product === "object" && "metadata" in product
            ? (product as Stripe.Product).metadata?.sku
            : undefined;
        if (sku) skus.push(sku);
      }

      const resendKey = process.env.RESEND_API_KEY;
      const from = process.env.EMAIL_FROM;
      if (email && resendKey && from) {
        const { subject, html } = buildDeliveryEmail(skus, {
          siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
          toolkitUrl: process.env.EMAIL_TOOLKIT_URL || "",
          vaultUrl: process.env.EMAIL_VAULT_URL,
        });
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ from, to: email, subject, html }),
        });
        if (!res.ok) console.error("[webhook] resend failed", await res.text());
      } else {
        console.log(`[webhook] purchase by ${email} (${skus.join(", ")}) — email not configured, skipped`);
      }
    } catch (e) {
      console.error("[webhook] handling error", e);
    }
  }

  return NextResponse.json({ ok: true });
}
