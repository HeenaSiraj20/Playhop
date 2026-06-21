-- ─────────────────────────────────────────────────────────────────────────────
-- PlayHop Database Schema
-- Paste this into: Supabase Dashboard → SQL Editor → Run
-- ─────────────────────────────────────────────────────────────────────────────

-- 1. USER PROFILES (auto-created when user signs up)
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  phone text,
  email text,
  avatar_url text,
  city text default 'Bangalore',
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, phone, email)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.phone,
    new.email
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. BOOKINGS
create table if not exists public.bookings (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  zone_id integer not null,
  zone_name text not null,
  zone_slug text not null,
  zone_category text,
  booking_date date not null,
  slot_time text not null,
  guests integer not null default 1,
  subtotal integer not null,
  gst integer not null,
  total integer not null,
  status text default 'confirmed' check (status in ('pending','confirmed','cancelled','completed')),
  razorpay_order_id text,
  razorpay_payment_id text,
  qr_code text,
  created_at timestamptz default now()
);

-- 3. SAVED ZONES (wishlist)
create table if not exists public.saved_zones (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  zone_id integer not null,
  zone_name text not null,
  zone_slug text not null,
  created_at timestamptz default now(),
  unique(user_id, zone_id)
);

-- 4. REVIEWS
create table if not exists public.reviews (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  zone_id integer not null,
  booking_id uuid references public.bookings(id),
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- ── ROW LEVEL SECURITY ────────────────────────────────────────────────────────

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.saved_zones enable row level security;
alter table public.reviews enable row level security;

-- Profiles: users can only see/edit their own
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Bookings: users can only see/create their own
create policy "Users can view own bookings" on public.bookings for select using (auth.uid() = user_id);
create policy "Users can create bookings" on public.bookings for insert with check (auth.uid() = user_id);
create policy "Users can update own bookings" on public.bookings for update using (auth.uid() = user_id);

-- Saved zones
create policy "Users can manage saved zones" on public.saved_zones for all using (auth.uid() = user_id);

-- Reviews
create policy "Anyone can view reviews" on public.reviews for select using (true);
create policy "Users can create reviews" on public.reviews for insert with check (auth.uid() = user_id);

-- ── INDEXES ───────────────────────────────────────────────────────────────────
create index if not exists bookings_user_id_idx on public.bookings(user_id);
create index if not exists bookings_zone_id_idx on public.bookings(zone_id);
create index if not exists bookings_status_idx on public.bookings(status);
create index if not exists reviews_zone_id_idx on public.reviews(zone_id);
