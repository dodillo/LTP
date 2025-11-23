create table if not exists public.site_copy (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  locale text not null default 'fr',
  title text,
  body text,
  media_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_site_copy_locale_key on public.site_copy (locale, key);

create trigger set_site_copy_updated_at
  before update on public.site_copy
  for each row
  execute procedure public.set_current_timestamp_updated_at();
