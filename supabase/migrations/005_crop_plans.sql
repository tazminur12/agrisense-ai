-- Crop planning saved plans
create table if not exists public.crop_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  farm_id uuid references public.farms (id) on delete set null,
  location_id text not null,
  land_size double precision not null,
  land_unit text not null,
  season text not null,
  soil_type text,
  budget double precision,
  crop_id text,
  chosen_crop_bn text not null,
  chosen_crop_en text not null,
  estimated_profit double precision not null,
  estimated_cost double precision,
  expected_yield_value double precision,
  expected_yield_unit_bn text,
  expected_yield_unit_en text,
  roi double precision,
  match_score double precision,
  cost_seeds double precision,
  cost_fertilizer double precision,
  cost_labor double precision,
  cost_pesticide double precision,
  cost_irrigation double precision,
  planting_week integer,
  care_weeks integer,
  harvest_week integer,
  risk_factors_bn text[] not null default '{}',
  risk_factors_en text[] not null default '{}',
  recommendations jsonb,
  created_at timestamptz not null default now()
);

create index if not exists crop_plans_user_id_created_at_idx
  on public.crop_plans (user_id, created_at desc);

create index if not exists crop_plans_farm_id_idx on public.crop_plans (farm_id);

alter table public.crop_plans enable row level security;
