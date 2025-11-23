-- Extend arrangements to support slugs, galleries, categories, and Moroccan pricing
alter table public.arrangements
  add column if not exists slug text unique,
  add column if not exists currency text not null default 'MAD',
  add column if not exists gallery_urls text[] default array[]::text[],
  add column if not exists category text,
  add column if not exists delivery_window text,
  add column if not exists inventory integer default 0,
  add column if not exists status text not null default 'active';

create index if not exists idx_arrangements_slug on public.arrangements (slug);
create index if not exists idx_arrangements_category on public.arrangements (category);
create index if not exists idx_arrangements_status on public.arrangements (status);
create index if not exists idx_arrangements_tags_gin on public.arrangements using gin (tags);

-- Collections (packs / capsules)
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  price_from numeric(10,2),
  banner_image_url text,
  highlights text[] default array[]::text[],
  featured boolean not null default false,
  tags text[] default array[]::text[],
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_collections_featured on public.collections (featured);
create index if not exists idx_collections_tags_gin on public.collections using gin (tags);

create trigger set_collections_updated_at
  before update on public.collections
  for each row
  execute procedure public.set_current_timestamp_updated_at();
