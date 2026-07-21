-- Marketplace listings + buyer requests
create table if not exists public.marketplace_listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles (id) on delete cascade,
  name_bn text not null,
  name_en text not null,
  category text not null,
  crop_type_bn text not null,
  crop_type_en text not null,
  quantity double precision not null,
  unit_bn text not null,
  unit_en text not null,
  price_per_unit double precision not null,
  description_bn text not null,
  description_en text not null,
  images text[] not null default '{}',
  status text not null default 'active',
  location_bn text not null,
  location_en text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists marketplace_listings_seller_id_created_at_idx
  on public.marketplace_listings (seller_id, created_at desc);

create index if not exists marketplace_listings_status_created_at_idx
  on public.marketplace_listings (status, created_at desc);

create index if not exists marketplace_listings_category_idx
  on public.marketplace_listings (category);

create table if not exists public.marketplace_buyer_requests (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.marketplace_listings (id) on delete cascade,
  buyer_user_id uuid references public.profiles (id) on delete set null,
  buyer_name text not null,
  quantity_wanted double precision not null,
  message text not null,
  contact_phone text not null,
  contact_email text,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists marketplace_buyer_requests_listing_id_created_at_idx
  on public.marketplace_buyer_requests (listing_id, created_at desc);

create index if not exists marketplace_buyer_requests_buyer_user_id_idx
  on public.marketplace_buyer_requests (buyer_user_id);

create index if not exists marketplace_buyer_requests_status_idx
  on public.marketplace_buyer_requests (status);

alter table public.marketplace_listings enable row level security;
alter table public.marketplace_buyer_requests enable row level security;
