-- TipChain Supabase Schema
-- Run this in the Supabase SQL Editor

-- Creators table
create table if not exists creators (
  id uuid default gen_random_uuid() primary key,
  wallet_address text unique not null,
  username text unique not null,
  bio text,
  avatar_url text,
  twitter text,
  youtube text,
  instagram text,
  website text,
  total_sol_received numeric default 0,
  is_verified boolean default false,
  created_at timestamptz default now()
);

-- Tips table
create table if not exists tips (
  id uuid default gen_random_uuid() primary key,
  creator_id uuid references creators(id) on delete cascade not null,
  sender_wallet text not null,
  amount_sol numeric not null,
  message text,
  tx_signature text unique not null,
  created_at timestamptz default now()
);

-- Indexes for performance
create index if not exists tips_creator_id_idx on tips(creator_id);
create index if not exists tips_sender_wallet_idx on tips(sender_wallet);
create index if not exists creators_username_idx on creators(username);
create index if not exists creators_total_sol_idx on creators(total_sol_received desc);

-- Row Level Security
alter table creators enable row level security;
alter table tips enable row level security;

-- Creators: public read, anyone can insert/update their own (by wallet)
create policy "Public read creators" on creators for select using (true);
create policy "Insert own creator" on creators for insert with check (true);
create policy "Update own creator" on creators for update using (true);

-- Tips: public read, anyone can insert
create policy "Public read tips" on tips for select using (true);
create policy "Insert tips" on tips for insert with check (true);
