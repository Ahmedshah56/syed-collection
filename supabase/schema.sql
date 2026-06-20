-- =========================================================
-- Syed Collection — Supabase schema
-- Run this in: Supabase Dashboard -> SQL Editor -> New query
-- =========================================================

-- Needed for gen_random_uuid()
create extension if not exists "pgcrypto";

-- ---------- PRODUCTS ----------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('women', 'men')),
  subcategory text default '',
  price numeric not null check (price >= 0),
  old_price numeric check (old_price >= 0),
  image_url text not null,
  badge text check (badge in ('New', 'Sale') or badge is null),
  description text default '',
  sizes text[] default '{}',
  colors text[] default '{}',
  stock_quantity integer default 100,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists products_category_idx on products (category);
create index if not exists products_active_idx on products (is_active);

alter table products enable row level security;

-- Anyone (even logged-out visitors) can see active products
create policy "Public can view active products"
  on products for select
  using (is_active = true);

-- Only signed-in admins can create/update/delete products,
-- and they can see inactive (hidden) products too
create policy "Authenticated users can manage products"
  on products for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');


-- ---------- ORDERS ----------
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_phone text not null,
  customer_address text,
  items jsonb not null,           -- [{product_id, name, price, size, color, quantity}]
  subtotal numeric not null,
  total numeric not null,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists orders_status_idx on orders (status);
create index if not exists orders_created_idx on orders (created_at desc);

alter table orders enable row level security;

-- Anyone can place an order (the public checkout form uses the anon key)
create policy "Anyone can create an order"
  on orders for insert
  with check (true);

-- Only signed-in admins can read or update orders
create policy "Authenticated users can view orders"
  on orders for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can update orders"
  on orders for update
  using (auth.role() = 'authenticated');
