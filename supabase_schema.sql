-- ================================================
-- MapaQuest SST — Supabase Schema
-- Ejecuta esto en SQL Editor de tu proyecto Supabase
-- ================================================

-- 1. Jugadores activos (presencia en el mapa)
create table if not exists players (
  id           text primary key,
  name         text not null,
  avatar       text not null,
  x            float default 50,
  y            float default 50,
  zone         text default null,
  updated_at   timestamptz default now()
);

-- 2. Partidas / sesiones
create table if not exists game_sessions (
  id           uuid primary key default gen_random_uuid(),
  player_id    text not null,
  player_name  text not null,
  avatar       text not null,
  score        int default 0,
  zones_done   text[] default '{}',
  completed    boolean default false,
  accuracy     int default 0,
  time_secs    int default 0,
  created_at   timestamptz default now(),
  finished_at  timestamptz default null
);

-- 3. Leaderboard view
create or replace view leaderboard as
  select
    player_name,
    avatar,
    score,
    accuracy,
    time_secs,
    array_length(zones_done, 1) as zones_count,
    finished_at
  from game_sessions
  where completed = true
  order by score desc, time_secs asc
  limit 50;

-- 4. RLS
alter table players enable row level security;
alter table game_sessions enable row level security;

create policy "players_all"  on players       for all using (true) with check (true);
create policy "sessions_all" on game_sessions for all using (true) with check (true);

-- 5. Realtime
alter publication supabase_realtime add table players;
alter publication supabase_realtime add table game_sessions;
