# The Orange Cart Playbook

An affiliate-first TikTok Shop system, sold as **three editions** — each with its own pipeline and landing page for **brands & founders**, **creators**, and **agencies & operators**. Built on Next.js (App Router) + Tailwind, ready to deploy to Vercel. Thesis: *Ship a sample. Get ~$18 back. Every time.*

## The three pipelines

| Route | Audience | Edition | Price | Capture list |
|-------|----------|---------|-------|--------------|
| `/brands` | Brands & founders | Brand & Founder | $197 | `brands` |
| `/creators` | UGC / affiliate creators | Creator | $47 | `creators` |
| `/agencies` | Agencies & operators | Agency & Operator | $497 | `agencies` |

Every edition shares the same **8-part core** (Model · Content Engine · Hook Lab · Affiliate Engine · Compliance · Production Line · CX · 90-day rollout) and the **9-item Vault**, and differs in the accent color, the tailored chapter, the 90-day plan, and the price. Each landing page carries the rounded portfolio proof, its own hero, and an **email capture form** posting to `/api/capture` with its segment tag. A shared **cart** works across all three; `/checkout` is stubbed for a paid-download provider (Gumroad / Stan / Whop) or Stripe.

All proof figures are the **rounded / public** claims. No brand names appear anywhere in the site — that's the rule. The real figures stay out of this repo.

## Where to edit things

- **All copy, prices, editions, proof stats, core, Vault, and capture lists:** `lib/segments.ts` — the whole content model. Change text here and every page updates.
- **The cart:** `components/CartProvider.tsx`, `CartDrawer.tsx`, `AddToCartButton.tsx`.
- **The reusable landing page:** `components/LandingPage.tsx` (each of the three routes just renders it with its segment).
- **Brand accent color:** `tailwind.config.ts` → `colors.cart` (currently orange). Swap for your palette.
- **Store name "Orange Cart":** `components/Nav.tsx` and `app/layout.tsx`.

## Local dev

```bash
npm install
npm run dev
# http://localhost:3000
```

## Deploy to Vercel

Push this to the orange cart GitHub repo, then in Vercel: **Add New Project → import the repo → Deploy.** Framework auto-detects as Next.js. Every push to `main` redeploys.

## Payments + tracking (env vars)

Copy `.env.example` to `.env.local` for local dev, and add the same keys in **Vercel → Settings → Environment Variables** for production. Everything works without them — checkout just stays off and pixels don't load — so you can turn each on when ready.

**Stripe checkout.** Set `STRIPE_SECRET_KEY` (test key `sk_test_...` first, then live `sk_live_...`). Then `/checkout` creates a real Stripe Checkout Session and redirects to Stripe's hosted page; `/checkout/success` confirms the order and fires the Purchase pixel. Prices are read server-side from `lib/catalog.ts` (built from the editions + add-ons), so a tampered client can't change the amount. No products need to be pre-created in Stripe. Fulfillment (sending the files) is not automated — deliver via a Stripe payment-confirmation email/automation, or add a webhook later.

**Pixels.** Set any of `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_TIKTOK_PIXEL_ID`, `NEXT_PUBLIC_GA_ID`. `components/Analytics.tsx` injects only the ones you set. PageView fires automatically; `AddToCart`, `InitiateCheckout`, and `Purchase` fire from the app via `lib/track.ts` with value + item name.

**Email capture** still posts to its own `/api/capture` route (validates, tags by segment, logs). Pipe it to an ESP when you want leads stored durably — the front end already sends `{ segment, email }`.

No Klaviyo, no Shopify — those belong to other businesses and aren't wired in.

## Upsells at checkout (order bumps)

`/checkout` shows an **"Add before you check out"** rack (`components/OrderBump.tsx`) that surfaces the tools + consultation add-ons that pair with whatever's in the cart — segment-aware, one-click to add, tracked as `AddToCart`. Nothing to configure; it reads `lib/addons.ts`.

## Delivery email (automated receipt)

On a completed purchase, `/api/webhook` sends a branded delivery email with the buyer's downloads, the included Claude Toolkit, a note for any done-with-you services, and an upsell back to the add-ons. Setup:

1. In Stripe → **Developers → Webhooks**, add an endpoint at `https://<your-site>/api/webhook` for the event `checkout.session.completed`. Copy its signing secret.
2. In Vercel env, set `STRIPE_WEBHOOK_SECRET`, plus `RESEND_API_KEY`, `EMAIL_FROM` (a verified sender), `NEXT_PUBLIC_SITE_URL`, and `EMAIL_TOOLKIT_URL` (a hosted link to `orange-cart-toolkit.zip`). Fill the edition download links in `lib/downloads.ts`.
3. Redeploy. If email vars are absent the webhook still 200s and the `/checkout/success` page shows the downloads in-browser as a fallback.

Prefer no code? Use the standalone `orange-cart-delivery-email.html` template — paste it into Stripe's post-payment email, Klaviyo, Mailchimp, etc., and swap the `{{merge}}` fields. Also turn on Stripe's automatic receipt in **Settings → Emails**.
