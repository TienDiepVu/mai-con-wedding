-- Chạy script này trong SQL Editor của Supabase Dashboard

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  phone text default '',
  status text not null check (status in ('attending', 'declined')),
  guest_count integer not null default 1,
  attending_events text[] not null default '{}',
  note text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.wishes (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  relation text default 'Khách mời',
  message text not null,
  created_at timestamptz not null default now()
);

-- Bật Row Level Security (RLS)
alter table public.rsvps enable row level security;
alter table public.wishes enable row level security;

-- Khách mời chỉ có quyền gửi RSVP (không đọc danh sách SĐT của người khác)
create policy "Public can insert RSVP"
  on public.rsvps
  for insert
  to anon, authenticated
  with check (true);

-- Khách mời có thể đọc và gửi lời chúc công khai
create policy "Public can read wishes"
  on public.wishes
  for select
  to anon, authenticated
  using (true);

create policy "Public can insert wishes"
  on public.wishes
  for insert
  to anon, authenticated
  with check (true);
