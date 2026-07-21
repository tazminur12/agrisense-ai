-- Marketplace orders (delivery + payment)
create table if not exists public.marketplace_orders (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles (id) on delete cascade,
  listing_id uuid not null references public.marketplace_listings (id) on delete cascade,
  buyer_request_id uuid unique references public.marketplace_buyer_requests (id) on delete set null,
  buyer_name text not null,
  buyer_phone text not null,
  buyer_email text,
  product_name_bn text not null,
  product_name_en text not null,
  quantity double precision not null,
  unit_bn text not null,
  unit_en text not null,
  price_per_unit double precision not null,
  total_amount double precision not null,
  payment_method text not null default 'cod',
  payment_status text not null default 'unpaid',
  payment_txn_id text,
  payment_note text,
  paid_at timestamptz,
  delivery_status text not null default 'preparing',
  delivery_method text not null default 'dropoff',
  delivery_address text,
  delivery_note text,
  scheduled_at timestamptz,
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists marketplace_orders_seller_id_created_at_idx
  on public.marketplace_orders (seller_id, created_at desc);

create index if not exists marketplace_orders_payment_status_idx
  on public.marketplace_orders (payment_status);

create index if not exists marketplace_orders_delivery_status_idx
  on public.marketplace_orders (delivery_status);

alter table public.marketplace_orders enable row level security;
