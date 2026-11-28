# Lesson 39 – Instructor notes (Group300126)

**Topic:** Connect Stripe payment (Stripe Checkout API)
**When:** Tue 1 Dec 2026, 18:30–20:30 (Stockholm, CET)
**Historical source:** `frontend-from-0/Group021125` Lesson40, taught Thu 17 Sep 2026 (calendar topic "Connect Stripe payment (Stripe Checkout API)")
- starter `35aca7a` "Lesson 40 starter files" (identical ecom tree to Group021125 Lesson39 completed `ac8fcbf`)
- completed `5c79685` "Lesson40 completed files" (earlier instructor prep `ccadb88`)
- Group021125's own source for that lesson was Group200825 Lesson40 (starter `b43a96b`, completed `29643f5`).

> Student branch `prep-lesson-39` has the ecom app as it ends Lesson 38 (+ one catch-up line, see below). This branch adds the finished Stripe Checkout wiring (what we build in class) and these notes.

## Changes vs the historical code

- **Folder / names:** `Lesson40/ecom` becomes `Lesson39/ecom`; package name stays `ecom-300126`.
- **Roles claim namespace** stays `https://pyp-admin/roles` (matches the completed Lesson 37 ecom on main). Do not switch to `https://ecom-300126`.
- **Prisma 8 enums:** this cohort uses `Category` / `Currency` from `@/prisma/enums` (not the `ProductCategory` enum of Group021125), so the ported code uses those types.
- **Catch-up line in the student starter:** Group300126 Lesson 38 ended with `getStorefrontProducts` still returning `[]`. Group021125's Lesson 40 starter already read products from MongoDB, so the starter now uses `db.orm.products.all()` + `toAppProduct` in `src/lib/products.ts` (the products created in Lesson 38 show up in the storefront, which Stripe needs).
- **Optional Stripe ids:** the historical contract has required `priceId` / `productId` strings and the type `Product` required them. Here they are optional (`String?` in `contract.prisma`, `priceId?: string | null` in `Product`), so products created in Lesson 38 (without Stripe ids) and the admin create-product action keep working. `ProductCard` only shows the Checkout button when the product has a `priceId`. `contract.json` / `contract.d.ts` re-emitted with `npx prisma contract emit`.
- **Not ported:** the historical completed commit also refactored many existing pages from raw `<h1>/<p>` to a `Typography` component (cosmetic, no Stripe relevance). Only the `Typography` component itself is added, and it is used by the new checkout pages. The historical `createProduct` also still has the TODO comment for creating the Stripe product/price; that TODO comment is kept (homework / stretch).
- Stripe packages added: `stripe` and `@stripe/stripe-js`. `.env.example` gets `STRIPE_SECRET_KEY`.
- Type-check (`tsc --noEmit`) and eslint on the touched folders pass.

## Before class (Anna)

- Have a Stripe test-mode account with a **Product + Price** ready (copy a `price_...` id). Students need their own free Stripe account (test mode).
- To see the button in the storefront each product needs a `priceId` in MongoDB; with the optional-field change nothing breaks without it. Easiest demo path: paste a real `price_...` into a product document in Atlas (or wire the admin form, see homework).

## Lesson plan (~120 min)

1. **Frame (5 min)** – Goal: take money with Stripe Checkout (hosted payment page), not a custom card form. Students already have product cards from Lesson 38.
2. **Stripe Dashboard setup (10–15 min)** – test mode, Developers > API keys > Secret key → `STRIPE_SECRET_KEY` in `.env.local`. Create a Product + Price, copy the `price_...` id.
3. **Install SDK (5 min)** – `npm i stripe @stripe/stripe-js` (server uses `stripe`; `stripe-js` is for later client work).
4. **`src/lib/stripe.ts` (5–10 min)** – `import 'server-only'`, create the Stripe client, throw if the secret key is missing. Stress: never expose the secret key to the client.
5. **Checkout Session route `POST /api/checkout` (20–25 min)** – read `priceId` + `quantity` from `formData`, validate with Zod (`price_` prefix, positive integer quantity), `stripe.checkout.sessions.create({ line_items, mode: 'payment', success_url, cancel_url, metadata })`, then `NextResponse.redirect(session.url, 303)`. On any error redirect to `/checkout/error`.
6. **Checkout button (10 min)** – `CheckoutButton` is a plain `<form action="/api/checkout" method="POST">` with hidden `priceId` / `quantity` inputs. No client JS needed. Place it in `ProductCard`.
7. **Plumb the price id (10–15 min)** – `priceId` / `productId` on the Prisma contract (`contract.prisma`, then `npx prisma contract emit`), `Product` type, `toAppProduct`, `addProduct`, `ProductGrid` → `ProductCard`.
8. **Success + error pages (10 min)** – `/checkout/success?session_id=...` retrieves the session with `stripe.checkout.sessions.retrieve(id, { expand: ['line_items'] })` and renders by `session.status` (`open` / `complete` / `expired`). `/checkout/error` is the fallback page. `/checkout` is a placeholder for a future basket page.
9. **End-to-end test (10 min)** – run the app, click Checkout, pay with test card `4242 4242 4242 4242` (any future expiry, any CVC), land on the success page.
10. **Recap / Q&A (5 min)** – Checkout Session vs PaymentIntent, test vs live keys, why redirect flow and 303.

## Core concepts

| Concept | What to stress |
|---|---|
| Stripe Checkout | Hosted payment page; you create a Checkout Session and redirect the browser |
| Price ID | `price_...` identifies what the customer buys (amount and currency live on Stripe) |
| Secret key | Server-only (`STRIPE_SECRET_KEY`), test keys in class |
| `success_url` | Can contain `{CHECKOUT_SESSION_ID}`; verify the session server-side instead of trusting the URL |
| `line_items` | Array of `{ price, quantity }` |
| `mode: 'payment'` | One-time payment (vs `subscription`) |
| Route Handler + 303 | App Router route does the redirect; 303 turns the POST into a GET |
| `metadata` | Arbitrary key/values stored on the session (demo: `someSpecialValue`) |

## Questions to ask the room

1. Why must `STRIPE_SECRET_KEY` never go into a Client Component?
2. What is the difference between a Stripe Product and a Price?
3. Why redirect with status 303 after creating the session?
4. Where should Zod validation run: browser, route handler, or both?
5. What breaks if the button hardcodes one price id when you have many products?
6. After payment, how do you verify the session server-side instead of trusting the query string?

## Gotchas

- `Missing Stripe Secret key.` → `.env.local` not set or dev server not restarted after editing it.
- Roles missing / admin pages redirect → check the Auth0 namespace (`https://pyp-admin/roles`) and re-login after changing the Auth0 action.
- Button not visible → the product has no `priceId` yet (Checkout button only renders when `priceId` is set).
- Price must exist in the same Stripe mode (test) as the secret key; a live-mode `price_` with a test key fails and lands on `/checkout/error`.
- After editing `contract.prisma` run `npx prisma contract emit` and restart `npm run dev`.
- `import 'server-only'` throws if `stripe.ts` is imported from a Client Component. That is the point.

## Homework ideas

- In the admin create-product action: `stripe.products.create` + `stripe.prices.create`, then save `productId` / `priceId` on the Mongo product (TODO comment in `action.ts`).
- Basket page at `/checkout` with several `lineItems` (the route and `CheckoutButton` already accept multiple items).
- Coming up in this group: Lesson 40 NodeJs Introduction (8 Dec), Lesson 41 Stripe Webhooks (15 Dec).
