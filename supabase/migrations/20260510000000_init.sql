-- TipChain Initial Schema
-- Creates tables if they don't exist (idempotent)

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

create table if not exists tips (
  id uuid default gen_random_uuid() primary key,
  creator_id uuid references creators(id) on delete cascade not null,
  sender_wallet text not null,
  amount_sol numeric not null,
  message text,
  tx_signature text unique not null,
  created_at timestamptz default now()
);
