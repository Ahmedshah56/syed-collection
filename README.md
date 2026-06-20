# Syed Collection — React + Supabase

This is your storefront rebuilt in React, backed by a real Supabase database for
products and orders, plus an admin dashboard so you can add/edit products and
manage orders yourself — no code editing required after setup.

- Storefront: Home, Women's Collection, Men's Collection (with filters, quick view, cart, WhatsApp checkout)
- Admin Dashboard at `/admin`: add/edit/delete products, view & update order status
- Cart persists in the browser; placing an order saves it to Supabase **and** opens WhatsApp with the order summary

---

## 1. Create your Supabase project

1. Go to [supabase.com](https://supabase.com) and sign in (or create a free account).
2. Click **New Project**. Pick an organization, name it `syed-collection`, set a
   database password (save it somewhere safe — you won't need it day-to-day, but
   you'll want it if you ever connect another tool directly to the database),
   choose the region closest to Pakistan (e.g. Singapore), and click **Create new project**.
3. Wait ~2 minutes for it to finish provisioning.

## 2. Run the database schema

1. In your Supabase project, open **SQL Editor** (left sidebar) → **New query**.
2. Open `supabase/schema.sql` from this project, copy all of it, paste it into the
   SQL editor, and click **Run**. This creates the `products` and `orders` tables
   with the correct security rules (Row Level Security):
   - Anyone can view active products and place an order.
   - Only a signed-in admin can add/edit/delete products or view/update orders.
3. (Optional but recommended for your first run) Open `supabase/seed.sql`, paste it
   into a new query, and click **Run**. This adds ~20 sample products (women's and
   men's) using placeholder photos, so your site isn't empty while you set things up.
   You can edit or delete every one of them later from the Admin Dashboard.

## 3. Create your admin login

This is the email/password you'll use to sign into `/admin`.

1. In Supabase, open **Authentication** → **Users** → **Add user** → **Create new user**.
2. Enter your email and a password. Leave "Auto Confirm User" turned on.
3. Click **Create user**. That's it — anyone who can sign in with Supabase Auth on
   this project is treated as an admin, since only you will have a login here.

> Want a second admin (e.g. a staff member)? Repeat this step with their email.
> To remove someone's access, delete their user in the same screen.

## 4. Get your API keys

1. In Supabase, open **Project Settings** (gear icon) → **API**.
2. You'll need two values:
   - **Project URL** — looks like `https://xxxxxxxxxxxx.supabase.co`
   - **anon public key** — a long string under "Project API keys"
3. In this project folder, copy `.env.example` to a new file named `.env`:
   ```
   cp .env.example .env
   ```
4. Open `.env` and paste in your values:
   ```
   VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJI...
   VITE_WHATSAPP_NUMBER=923154901455
   ```
   (Change the WhatsApp number if needed — no `+` or spaces, just country code + number.)

**Never commit `.env` or share the anon key publicly in a way that lets people write
to your database directly** — though note the anon key is *meant* to be used in
frontend code; the Row Level Security policies from step 2 are what actually keep
your data safe (visitors can only insert orders and read active products).

## 5. Run it locally

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. Try placing a test order, then check **Table Editor
→ orders** in Supabase to see it land there. Visit `http://localhost:5173/admin/login`
and sign in with the user you created in step 3.

## 6. Deploy to Netlify (keeping your existing site)

You already have `syedcollectionstore.netlify.app` — you can redeploy to the same site:

1. Push this project to a GitHub repository.
2. In Netlify: **Site settings → Build & deploy → Link to a different repository**
   (or create a new site from this repo and later swap the domain over).
3. Build command: `npm run build` — Publish directory: `dist` (already set in `netlify.toml`).
4. In **Site settings → Environment variables**, add the same three variables from
   your `.env` file (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_WHATSAPP_NUMBER`).
5. Deploy. The `public/_redirects` file is already included so that routes like
   `/women` and `/admin` work correctly on refresh (Netlify needs this for any
   single-page React app).

## Day-to-day usage

- **Add a product:** go to `/admin`, sign in, click **Products → + Add Product**.
  Fill in name, category (women/men), price, an image URL, sizes and colors
  (comma-separated), and save. It appears on the storefront immediately.
- **Hide a product without deleting it:** edit it and set "Active" to "No (hidden)".
- **See orders:** `/admin → Orders`. Update the status dropdown as you confirm,
  ship, and deliver each order.
- **Product photos:** for now, products use an Image URL field — upload your photos
  to any image host (or set up a Supabase Storage bucket, see note below) and paste
  the link in. If you'd like direct photo upload from the Admin Dashboard added
  later, that's a small follow-up feature.

## Project structure

```
src/
  lib/supabaseClient.js     Supabase connection
  context/                  Cart + Auth global state
  hooks/                    Data fetching (products, orders) via React Query
  components/               Header, Footer, ProductCard, Cart, Modals, etc.
  pages/                    Home, Women, Men, NotFound
  pages/admin/               Login, Dashboard layout, Products, Orders
supabase/
  schema.sql                 Run first
  seed.sql                   Run second (optional sample data)
```

## Notes on "fully optimized"

- Routes are code-split (`React.lazy`) — visitors downloading the Home page don't
  download the Admin Dashboard code.
- Product data is cached and de-duplicated with React Query, so switching between
  Women/Men/Home doesn't refetch unnecessarily.
- Images use `loading="lazy"`.
- Vite splits vendor code (React, Supabase) into separate cacheable chunks.
- Row Level Security in Postgres — not app code — is what actually protects your
  data, so the rules hold even if someone inspects the frontend's API key.
