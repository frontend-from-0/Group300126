# Lesson 39

Connect Stripe payment (Stripe Checkout API) in the Next.js ecom app.

`ecom/` is the app as it stands at the end of Lesson 38: Auth0 roles, MongoDB + Prisma 8 (contract-based) for products, Vercel Blob for product images, admin create-product form, and the storefront. The storefront now reads products from MongoDB (`getStorefrontProducts` uses `db.orm.products.all()`). We add Stripe Checkout on top of it in class.

## Setup

```bash
cd Lesson39/ecom
cp .env.example .env.local
npm install
npm run dev
```

- Auth0: reuse the Lesson 37 application. `ROLES_CLAIM` in `src/lib/auth0.ts` is `https://pyp-admin/roles` and must match the post-login action.
- `DATABASE_URL`: MongoDB Atlas (replica set) connection string.
- `BLOB_READ_WRITE_TOKEN`: from the Vercel Blob store.
- Before class: create a free Stripe account (https://dashboard.stripe.com/register) and stay in test mode.
