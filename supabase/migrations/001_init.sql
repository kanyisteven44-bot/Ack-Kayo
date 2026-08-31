-- Supabase migration: initial schema for ACK KAYO
-- Use UUIDs and timestamps

create extension if not exists "pgcrypto";

-- profiles
create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  email text,
  full_name text,
  parish_id uuid,
  kayo_group_id uuid,
  journey_stage text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- churches / dioceses / parishes
create table if not exists churches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text,
  created_at timestamptz default now()
);

create table if not exists parishes (
  id uuid primary key default gen_random_uuid(),
  church_id uuid references churches(id) on delete set null,
  name text not null,
  created_at timestamptz default now()
);

-- kayo_groups
create table if not exists kayo_groups (
  id uuid primary key default gen_random_uuid(),
  parish_id uuid references parishes(id) on delete set null,
  name text not null,
  description text,
  created_at timestamptz default now()
);

-- group_members
create table if not exists group_members (
  id uuid primary key default gen_random_uuid(),
  group_id uuid references kayo_groups(id) on delete cascade,
  profile_id uuid references profiles(id) on delete cascade,
  role text,
  joined_at timestamptz default now()
);

-- events
create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  organizer_id uuid references profiles(id) on delete set null,
  title text not null,
  description text,
  location text,
  start_at timestamptz,
  end_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists event_registrations (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade,
  profile_id uuid references profiles(id) on delete cascade,
  registered_at timestamptz default now()
);

-- devotionals
create table if not exists devotionals (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  scripture text,
  reflection text,
  prayer text,
  action text,
  published_at timestamptz default now()
);

-- reels
create table if not exists reel_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null
);

create table if not exists reels (
  id uuid primary key default gen_random_uuid(),
  creator_id uuid references profiles(id) on delete set null,
  category_id uuid references reel_categories(id) on delete set null,
  title text,
  url text,
  created_at timestamptz default now()
);

-- service opportunities
create table if not exists service_opportunities (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  location text,
  date timestamptz,
  spots integer,
  created_at timestamptz default now()
);

create table if not exists service_registrations (
  id uuid primary key default gen_random_uuid(),
  service_id uuid references service_opportunities(id) on delete cascade,
  profile_id uuid references profiles(id) on delete cascade,
  registered_at timestamptz default now()
);

-- journey
create table if not exists journey_stages (
  id uuid primary key default gen_random_uuid(),
  key text unique,
  title text,
  description text
);

create table if not exists user_journey_progress (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  stage_key text,
  progress integer default 0,
  updated_at timestamptz default now()
);

-- notifications
create table if not exists notifications (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid references profiles(id) on delete cascade,
  title text,
  body text,
  read boolean default false,
  created_at timestamptz default now()
);
