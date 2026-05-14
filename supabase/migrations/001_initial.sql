-- ============================================================
-- Summit Roofing & Restoration — Initial Schema
-- ============================================================

create extension if not exists "pgcrypto";

-- ─── ENUM TYPES ──────────────────────────────────────────────
create type lead_status as enum ('new', 'contacted', 'booked', 'closed', 'lost');
create type lead_urgency as enum ('emergency', 'urgent', 'standard', 'flexible');
create type lead_service_type as enum (
  'inspection',
  'repair',
  'replacement',
  'gutters',
  'emergency',
  'other'
);
create type message_role as enum ('user', 'assistant');

-- ─── LEADS ───────────────────────────────────────────────────
create table leads (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  session_id        text unique,
  name              text,
  phone             text,
  email             text,
  address           text,
  city              text,
  service_type      lead_service_type,
  description       text,
  urgency           lead_urgency default 'standard',
  preferred_callback text,
  status            lead_status not null default 'new',
  summary           text,
  source            text not null default 'chat'
);

create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger leads_updated_at
  before update on leads
  for each row execute procedure set_updated_at();

-- ─── LEAD MESSAGES ───────────────────────────────────────────
create table lead_messages (
  id         uuid primary key default gen_random_uuid(),
  lead_id    uuid not null references leads(id) on delete cascade,
  role       message_role not null,
  content    text not null,
  created_at timestamptz not null default now()
);
create index lead_messages_lead_id_idx on lead_messages(lead_id);

-- ─── LEAD PHOTOS ─────────────────────────────────────────────
create table lead_photos (
  id           uuid primary key default gen_random_uuid(),
  lead_id      uuid not null references leads(id) on delete cascade,
  storage_path text not null,
  public_url   text not null,
  filename     text not null,
  created_at   timestamptz not null default now()
);
create index lead_photos_lead_id_idx on lead_photos(lead_id);

-- ─── STAFF NOTES ─────────────────────────────────────────────
create table staff_notes (
  id         uuid primary key default gen_random_uuid(),
  lead_id    uuid not null references leads(id) on delete cascade,
  content    text not null,
  author_id  uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index staff_notes_lead_id_idx on staff_notes(lead_id);

-- ─── ROW LEVEL SECURITY ──────────────────────────────────────

alter table leads enable row level security;
create policy "anon_insert_leads" on leads for insert to anon with check (true);
create policy "auth_all_leads" on leads for all to authenticated using (true) with check (true);

alter table lead_messages enable row level security;
create policy "anon_insert_messages" on lead_messages for insert to anon with check (true);
create policy "auth_all_messages" on lead_messages for all to authenticated using (true) with check (true);

alter table lead_photos enable row level security;
create policy "anon_insert_photos" on lead_photos for insert to anon with check (true);
create policy "auth_all_photos" on lead_photos for all to authenticated using (true) with check (true);

alter table staff_notes enable row level security;
create policy "auth_all_notes" on staff_notes for all to authenticated using (true) with check (true);

-- ─── STORAGE BUCKET POLICIES ─────────────────────────────────
-- Run after creating the 'lead-photos' bucket in Supabase dashboard:
--
-- create policy "anon_upload_lead_photos" on storage.objects
--   for insert to anon
--   with check (bucket_id = 'lead-photos');
--
-- create policy "auth_all_lead_photos" on storage.objects
--   for all to authenticated
--   using (bucket_id = 'lead-photos')
--   with check (bucket_id = 'lead-photos');
--
-- create policy "public_read_lead_photos" on storage.objects
--   for select to public
--   using (bucket_id = 'lead-photos');
