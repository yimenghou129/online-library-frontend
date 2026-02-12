-- Run this in Supabase Dashboard → SQL Editor to create the books table.

create table if not exists public.books (
  id text primary key,
  title text not null,
  author text,
  cover text,
  status text not null default 'want-to-read',
  categories jsonb default '[]',
  tags jsonb default '[]',
  rating smallint,
  review text,
  finished_date date,
  notes jsonb default '[]',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Allow anonymous read/write (required for frontend anon key)
alter table public.books enable row level security;

drop policy if exists "Allow all for anon" on public.books;
create policy "Allow all for anon"
  on public.books
  for all
  to anon
  using (true)
  with check (true);

-- If inserts still fail: Supabase Dashboard → Authentication → Policies
-- ensure "anon" can insert. Or temporarily: alter table public.books disable row level security;

-- Optional: updated_at trigger
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists books_updated_at on public.books;
create trigger books_updated_at
  before update on public.books
  for each row execute function public.set_updated_at();
