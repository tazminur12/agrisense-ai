-- Disease detection reports
create table if not exists public.disease_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  farm_id uuid references public.farms (id) on delete set null,
  crop_id text not null,
  crop_name_bn text not null,
  crop_name_en text not null,
  image_url text not null,
  disease_slug text not null,
  disease_name_bn text not null,
  disease_name_en text not null,
  confidence double precision not null,
  is_healthy boolean not null default false,
  is_low_confidence boolean not null default false,
  cause_bn text not null,
  cause_en text not null,
  treatment_bn text[] not null default '{}',
  treatment_en text[] not null default '{}',
  pesticide_bn text not null,
  pesticide_en text not null,
  top_predictions jsonb,
  model_source text,
  detected_at timestamptz not null default now(),
  status text not null default 'open'
);

create index if not exists disease_reports_user_id_detected_at_idx
  on public.disease_reports (user_id, detected_at desc);

create index if not exists disease_reports_farm_id_detected_at_idx
  on public.disease_reports (farm_id, detected_at desc);

alter table public.disease_reports enable row level security;
