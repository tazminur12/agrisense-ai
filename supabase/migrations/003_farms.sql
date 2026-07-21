-- Farm management tables
create table if not exists public.farms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  location text not null,
  land_size double precision not null,
  land_unit text not null,
  soil_type text not null,
  current_crop_bn text not null default '—',
  current_crop_en text not null default '—',
  thumbnail_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists farms_owner_id_idx on public.farms (owner_id);

create table if not exists public.farm_expenses (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms (id) on delete cascade,
  date date not null,
  category text not null,
  amount double precision not null,
  note text not null default ''
);

create index if not exists farm_expenses_farm_id_date_idx on public.farm_expenses (farm_id, date desc);

create table if not exists public.farm_workers (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms (id) on delete cascade,
  name text not null,
  role_bn text not null,
  role_en text not null,
  phone text not null,
  daily_wage double precision not null,
  status text not null default 'active',
  present_today boolean not null default false
);

create index if not exists farm_workers_farm_id_idx on public.farm_workers (farm_id);

create table if not exists public.harvest_records (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms (id) on delete cascade,
  crop_bn text not null,
  crop_en text not null,
  date date not null,
  quantity double precision not null,
  unit text not null,
  quality_grade text not null
);

create index if not exists harvest_records_farm_id_date_idx on public.harvest_records (farm_id, date desc);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms (id) on delete cascade,
  name_bn text not null,
  name_en text not null,
  category text not null,
  quantity double precision not null,
  unit_bn text not null,
  unit_en text not null,
  low_stock_threshold double precision not null
);

create index if not exists inventory_items_farm_id_idx on public.inventory_items (farm_id);

create table if not exists public.farm_journal_entries (
  id uuid primary key default gen_random_uuid(),
  farm_id uuid not null references public.farms (id) on delete cascade,
  image_url text not null,
  caption text not null default '',
  crop_stage text not null,
  date date not null,
  linked_disease_report_id uuid,
  created_at timestamptz not null default now()
);

create index if not exists farm_journal_entries_farm_id_date_idx on public.farm_journal_entries (farm_id, date desc);

alter table public.farms enable row level security;
alter table public.farm_expenses enable row level security;
alter table public.farm_workers enable row level security;
alter table public.harvest_records enable row level security;
alter table public.inventory_items enable row level security;
alter table public.farm_journal_entries enable row level security;
