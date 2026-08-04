import Link from "next/link";
import Stripe from "stripe";
import { PurchaseTracker } from "@/components/PurchaseTracker";
import { downloadFor, isLive } from "@/lib/downloads";

// Post-payment page. Retrieves the Stripe session to (1) fire an accurate
// Purchase event, (2) show the order total, and (3) hand the buyer download
// links for the editions they bought. Add-ons are services → "we'll reach out."
export default async function Success({
  searchParams,
}: {
  searchParams: { session_id?: string };
}) {
  let amount: number | undefined;
  let currency = "USD";
  let purchasedSkus: string[] = [];

  const key = process.env.STRIPE_SECRET_KEY;
  const sessionId = searchParams?.session_id;

  if (key && sessionId) {
    try {
      const stripe = new Stripe(key);
      const session = await stripe.checkout.sessions.retrieve(sessionId, {
        expand: ["line_items.data.price.product"],
      });
      if (session.amount_total != null) amount = session.amount_total / 100;
      if (session.currency) currency = session.currency.toUpperCase();
      for (const li of session.line_items?.data ?? []) {
        const product = li.price?.product;
        const sku =
          product && typeof product === "object" && "metadata" in product
            ? (product as Stripe.Product).metadata?.sku
            : undefined;
        if (sku) purchasedSkus.push(sku);
      }
    } catch {
      // fall through — still show the thank-you
    }
  }

  const downloads = purchasedSkus.map((sku) => downloadFor(sku)).filter(Boolean) as {
    label: string;
    url: string;
  }[];
  const boughtService = purchasedSkus.some((sku) => !downloadFor(sku));

  return (
    <main className="mx-auto max-w-2xl px-5 py-24 text-center">
      <PurchaseTracker value={amount} currency={currency} />
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-cart-500 text-2xl text-white">
        ✓
      </div>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">You're in.</h1>
      <p className="mt-3 text-ink/70">
        {amount != null ? `Payment of $${amount} received.` : "Payment received."} A receipt is on its way
        to your inbox.
      </p>

      {downloads.length > 0 && (
        <div className="mt-8 rounded-2xl border border-black/10 bg-white p-6 text-left">
          <h2 className="text-lg font-semibold">Your downloads</h2>
          <div className="mt-4 space-y-3">
            {downloads.map((d) =>
              isLive(d.url) ? (
                <a
                  key={d.label}
                  href={d.url}
                  className="flex items-center justify-between rounded-full bg-cart-500 px-5 py-3 font-semibold text-white transition hover:bg-cart-600"
                >
                  <span>{d.label}</span>
                  <span>Download →</span>
                </a>
              ) : (
                <div key={d.label} className="rounded-full bg-cart-50 px-5 py-3 text-sm text-ink/70">
                  {d.label} — we'll email your files shortly.
                </div>
              )
            )}
          </div>
        </div>
      )}

      {boughtService && (
        <p className="mt-6 text-ink/60">
          For your add-on service, we'll reach out by email to get you set up.
        </p>
      )}

      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-black"
      >
        Back to home
      </Link>
    </main>
  );
}
