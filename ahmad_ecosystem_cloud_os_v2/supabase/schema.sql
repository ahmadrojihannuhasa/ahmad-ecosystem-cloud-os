-- Ahmad Ecosystem Control OS V2
-- Jalankan di Supabase SQL Editor.

create extension if not exists "uuid-ossp";

create table if not exists organizations (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  created_at timestamptz default now()
);

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz default now()
);

create table if not exists memberships (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','finance','sales','content','event','production')),
  created_at timestamptz default now(),
  unique(org_id, user_id)
);

create table if not exists brands (
  slug text primary key,
  org_id uuid references organizations(id) on delete cascade,
  name text not null,
  category text,
  description text,
  public_order int default 0,
  is_active boolean default true
);

create table if not exists clients (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  name text not null,
  phone text,
  email text,
  city text,
  source text,
  tags text[] default '{}',
  notes text,
  created_at timestamptz default now(),
  unique(org_id, phone)
);

create table if not exists services (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  brand_slug text references brands(slug),
  name text not null,
  description text,
  starting_price numeric default 0,
  is_public boolean default true
);

create table if not exists leads (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  brand_slug text references brands(slug),
  service_id uuid references services(id) on delete set null,
  need_type text,
  source text,
  stage text not null default 'new_lead',
  estimated_value numeric default 0,
  probability int default 30,
  next_follow_up_at timestamptz,
  notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  lead_id uuid references leads(id) on delete set null,
  client_id uuid references clients(id) on delete set null,
  brand_slug text references brands(slug),
  title text not null,
  status text default 'planned',
  deadline_at timestamptz,
  value numeric default 0,
  notes text,
  created_at timestamptz default now()
);

create table if not exists events (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  project_id uuid references projects(id) on delete set null,
  brand_slug text references brands(slug),
  title text not null,
  start_at timestamptz,
  end_at timestamptz,
  location text,
  crew jsonb default '[]',
  budget jsonb default '{}',
  repertoire jsonb default '[]',
  status text default 'draft',
  google_event_id text,
  created_at timestamptz default now()
);

create table if not exists transactions (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  brand_slug text references brands(slug),
  project_id uuid references projects(id) on delete set null,
  client_id uuid references clients(id) on delete set null,
  direction text check (direction in ('income','expense')) not null,
  amount numeric not null,
  category text,
  payment_method text,
  note text,
  happened_at timestamptz default now(),
  created_at timestamptz default now()
);

create table if not exists invoices (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  project_id uuid references projects(id) on delete set null,
  brand_slug text references brands(slug),
  invoice_no text unique not null,
  status text default 'draft',
  subtotal numeric default 0,
  discount numeric default 0,
  tax numeric default 0,
  total numeric default 0,
  due_date date,
  public_token text unique default encode(gen_random_bytes(16), 'hex'),
  created_at timestamptz default now()
);

create table if not exists invoice_items (
  id uuid primary key default uuid_generate_v4(),
  invoice_id uuid references invoices(id) on delete cascade,
  description text not null,
  qty numeric default 1,
  price numeric default 0,
  total numeric default 0
);

create table if not exists portfolio_items (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  brand_slug text references brands(slug),
  title text not null,
  description text,
  public_url text,
  cover_url text,
  category text,
  is_public boolean default true,
  published_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists content_items (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  brand_slug text references brands(slug),
  platform text,
  title text,
  caption text,
  cta text,
  status text default 'idea',
  publish_at timestamptz,
  metrics jsonb default '{}',
  created_at timestamptz default now()
);

create table if not exists music_projects (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  brand_slug text references brands(slug),
  title text not null,
  genre text,
  brief text,
  lyrics text,
  prompt text,
  mix_notes text,
  status text default 'idea',
  created_at timestamptz default now()
);

create table if not exists prompt_bank (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  brand_slug text references brands(slug),
  title text not null,
  category text,
  prompt text not null,
  created_at timestamptz default now()
);

create table if not exists follow_ups (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  lead_id uuid references leads(id) on delete cascade,
  client_id uuid references clients(id) on delete set null,
  title text not null,
  channel text default 'whatsapp',
  due_at timestamptz,
  done_at timestamptz,
  message text,
  created_at timestamptz default now()
);

create table if not exists integrations (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  provider text not null,
  status text default 'not_configured',
  config jsonb default '{}',
  created_at timestamptz default now()
);

create table if not exists audit_logs (
  id uuid primary key default uuid_generate_v4(),
  org_id uuid references organizations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity text,
  entity_id text,
  payload jsonb default '{}',
  created_at timestamptz default now()
);

alter table organizations enable row level security;
alter table profiles enable row level security;
alter table memberships enable row level security;
alter table brands enable row level security;
alter table clients enable row level security;
alter table services enable row level security;
alter table leads enable row level security;
alter table projects enable row level security;
alter table events enable row level security;
alter table transactions enable row level security;
alter table invoices enable row level security;
alter table invoice_items enable row level security;
alter table portfolio_items enable row level security;
alter table content_items enable row level security;
alter table music_projects enable row level security;
alter table prompt_bank enable row level security;
alter table follow_ups enable row level security;
alter table integrations enable row level security;
alter table audit_logs enable row level security;

create or replace function public.is_org_member(target_org uuid)
returns boolean language sql security definer as $$
  select exists(select 1 from memberships m where m.org_id = target_org and m.user_id = auth.uid());
$$;

create or replace function public.has_role(target_org uuid, roles text[])
returns boolean language sql security definer as $$
  select exists(select 1 from memberships m where m.org_id = target_org and m.user_id = auth.uid() and m.role = any(roles));
$$;

-- RLS: members can read/write org data; refine later for stricter roles.
do $$ declare t text; begin
  foreach t in array array['brands','clients','services','leads','projects','events','transactions','invoices','portfolio_items','content_items','music_projects','prompt_bank','follow_ups','integrations','audit_logs'] loop
    execute format('drop policy if exists member_all on %I', t);
    execute format('create policy member_all on %I for all using (public.is_org_member(org_id)) with check (public.is_org_member(org_id))', t);
  end loop;
end $$;

create policy profiles_self on profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy memberships_read on memberships for select using (public.is_org_member(org_id));

-- Public read for public pages.
create policy public_portfolio_read on portfolio_items for select using (is_public = true);
create policy public_services_read on services for select using (is_public = true);
create policy public_brands_read on brands for select using (is_active = true);

-- Seed default org and brands.
insert into organizations(name, slug) values ('Ahmad Creative Ecosystem', 'ahmad-creative-ecosystem') on conflict(slug) do nothing;

insert into brands(slug, org_id, name, category, description, public_order) values
('soundkos', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Soundkos Production', 'audio', 'Recording, aransemen, mixing, mastering, audio post', 1),
('vianada', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Vianada Entertainment', 'event', 'Live entertainment wedding, kafe, event komunitas', 2),
('vianada-religi', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Vianada Religi / Nadva Ensemble', 'religi', 'Hadroh modern, religi wedding, majelis', 3),
('vianada-academy', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Vianada Academy', 'education', 'Les keyboard, Ableton, home recording', 4),
('sound-heaven', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Sound Heaven', 'media', 'Ambient, sleep, meditation, new age music', 5),
('soundblend', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Soundblend Coffee', 'space', 'Coffee space, komunitas, live akustik', 6),
('beranda-musik', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Beranda Musik', 'media', 'Media, dokumentasi, publikasi, label kecil', 7),
('digital-products', (select id from organizations where slug='ahmad-creative-ecosystem'), 'Produk Digital', 'digital', 'Ebook, template, prompt pack, modul kelas', 8)
on conflict(slug) do update set name=excluded.name;

insert into services(org_id, brand_slug, name, description, starting_price) values
((select id from organizations where slug='ahmad-creative-ecosystem'), 'soundkos', 'Mixing + Mastering', 'Rapi, hangat, siap upload', 100000),
((select id from organizations where slug='ahmad-creative-ecosystem'), 'soundkos', 'Aransemen Lagu', 'Dari lirik/guide ke aransemen utuh', 750000),
((select id from organizations where slug='ahmad-creative-ecosystem'), 'vianada', 'Dangdut Band Wedding', 'Live band untuk wedding dan event', 2500000),
((select id from organizations where slug='ahmad-creative-ecosystem'), 'vianada-religi', 'Hadroh Modern Religi', 'Rebana modern untuk majelis dan wedding religi', 2500000),
((select id from organizations where slug='ahmad-creative-ecosystem'), 'vianada-academy', 'Private Keyboard / Ableton', 'Kelas bertahap 12 pertemuan', 50000)
on conflict do nothing;
