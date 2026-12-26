export const LEAD_SCHEMA_MIGRATION = "001_init.sql";

export const LEAD_SCHEMA_SQL = `
create table if not exists leads (
  id uuid primary key,
  created_at timestamptz not null default now(),
  kind text not null,
  zip text,
  issue_type text,
  property_type text,
  timeline text,
  owns_home text,
  name text not null,
  phone text,
  email text not null,
  company text,
  service_area text,
  message text,
  page_url text not null,
  city_slug text,
  consent_version text not null,
  consent_text text not null,
  consent_accepted boolean not null,
  webhook_status text not null default 'skipped',
  user_agent text
);

create index if not exists leads_created_at_idx on leads (created_at desc);
create index if not exists leads_kind_idx on leads (kind);
`;
