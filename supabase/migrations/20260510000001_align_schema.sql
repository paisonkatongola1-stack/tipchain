-- Align creators table columns to match TipChain app expectations
alter table creators
  add column if not exists twitter text,
  add column if not exists youtube text,
  add column if not exists instagram text,
  add column if not exists website text,
  add column if not exists total_sol_received numeric default 0;

-- Copy data from old columns if they exist
update creators set
  twitter = twitter_url,
  youtube = youtube_url,
  instagram = instagram_url,
  website = website_url,
  total_sol_received = coalesce(total_tips_received, 0)
where twitter is null;

-- Align tips table columns
alter table tips
  add column if not exists sender_wallet text,
  add column if not exists tx_signature text;

-- Copy existing data
update tips set
  sender_wallet = coalesce(supporter_wallet, ''),
  tx_signature = coalesce(transaction_signature, '')
where sender_wallet is null;

-- Add unique constraint on tx_signature
alter table tips drop constraint if exists tips_tx_signature_key;
alter table tips add constraint tips_tx_signature_key unique (tx_signature);

-- Add indexes
create index if not exists tips_creator_id_idx on tips(creator_id);
create index if not exists tips_sender_wallet_idx on tips(sender_wallet);
create index if not exists creators_username_idx on creators(username);
create index if not exists creators_total_sol_idx on creators(total_sol_received desc);

-- Ensure RLS policies exist
alter table creators enable row level security;
alter table tips enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where tablename='creators' and policyname='Public read creators') then
    create policy "Public read creators" on creators for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='creators' and policyname='Insert own creator') then
    create policy "Insert own creator" on creators for insert with check (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='creators' and policyname='Update own creator') then
    create policy "Update own creator" on creators for update using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='tips' and policyname='Public read tips') then
    create policy "Public read tips" on tips for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='tips' and policyname='Insert tips') then
    create policy "Insert tips" on tips for insert with check (true);
  end if;
end $$;
