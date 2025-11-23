create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text,
  phone text,
  city text,
  address_notes text,
  delivery_window text,
  subtotal numeric(10,2),
  total numeric(10,2),
  currency text not null default 'MAD',
  status text not null default 'pending',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_orders_status_created_at on public.orders (status, created_at desc);
create index if not exists idx_orders_created_at on public.orders (created_at desc);

create trigger set_orders_updated_at
  before update on public.orders
  for each row
  execute procedure public.set_current_timestamp_updated_at();
