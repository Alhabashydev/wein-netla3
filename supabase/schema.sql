create table if not exists public.outings (
  id text primary key,
  name text not null,
  type text not null check (type in ('مطعم', 'كافيه', 'بر', 'بحر', 'سينما', 'بولينج', 'قيم نت', 'غيره')),
  city text not null,
  date date not null,
  main_time time not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.participants (
  id text primary key,
  outing_id text not null references public.outings(id) on delete cascade,
  name text not null,
  name_norm text not null,
  status text not null check (status in ('جاي', 'يمكن', 'ما أقدر')),
  created_at timestamptz not null default now(),
  unique (outing_id, name_norm)
);

create table if not exists public.vote_options (
  id text primary key,
  outing_id text not null references public.outings(id) on delete cascade,
  category text not null check (category in ('places', 'times')),
  label text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.votes (
  id text primary key,
  outing_id text not null references public.outings(id) on delete cascade,
  option_id text not null references public.vote_options(id) on delete cascade,
  category text not null check (category in ('places', 'times')),
  voter_name text not null,
  voter_norm text not null,
  created_at timestamptz not null default now(),
  unique (outing_id, category, voter_norm)
);

create index if not exists participants_outing_id_idx on public.participants(outing_id);
create index if not exists vote_options_outing_id_idx on public.vote_options(outing_id);
create index if not exists votes_outing_id_idx on public.votes(outing_id);
create index if not exists votes_option_id_idx on public.votes(option_id);

alter table public.outings enable row level security;
alter table public.participants enable row level security;
alter table public.vote_options enable row level security;
alter table public.votes enable row level security;

drop policy if exists "public read outings" on public.outings;
create policy "public read outings" on public.outings for select using (true);

drop policy if exists "public create outings" on public.outings;
create policy "public create outings" on public.outings for insert with check (true);

drop policy if exists "public update outings" on public.outings;
create policy "public update outings" on public.outings for update using (true) with check (true);

drop policy if exists "public read participants" on public.participants;
create policy "public read participants" on public.participants for select using (true);

drop policy if exists "public create participants" on public.participants;
create policy "public create participants" on public.participants for insert with check (true);

drop policy if exists "public update participants" on public.participants;
create policy "public update participants" on public.participants for update using (true) with check (true);

drop policy if exists "public read vote options" on public.vote_options;
create policy "public read vote options" on public.vote_options for select using (true);

drop policy if exists "public create vote options" on public.vote_options;
create policy "public create vote options" on public.vote_options for insert with check (true);

drop policy if exists "public update vote options" on public.vote_options;
create policy "public update vote options" on public.vote_options for update using (true) with check (true);

drop policy if exists "public read votes" on public.votes;
create policy "public read votes" on public.votes for select using (true);

drop policy if exists "public create votes" on public.votes;
create policy "public create votes" on public.votes for insert with check (true);

drop policy if exists "public update votes" on public.votes;
create policy "public update votes" on public.votes for update using (true) with check (true);

-- لتحديث الصفحات المفتوحة تلقائيًا، فعّل Realtime لهذه الجداول.
do $$
begin
  alter publication supabase_realtime add table public.outings;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.participants;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.vote_options;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.votes;
exception when duplicate_object then null;
end $$;
