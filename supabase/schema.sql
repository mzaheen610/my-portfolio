create extension if not exists "pgcrypto";

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null,
  description text not null default '',
  highlights text[] not null default '{}',
  tech_stack text[] not null default '{}',
  category text not null default 'robotics',
  year text,
  image_url text,
  github_url text,
  demo_url text,
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 99,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;
create policy "Published projects are public" on public.projects for select using (published = true);
create policy "Authenticated users manage projects" on public.projects for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('portfolio-images', 'portfolio-images', true) on conflict (id) do update set public = true;
create policy "Portfolio images are public" on storage.objects for select using (bucket_id = 'portfolio-images');
create policy "Authenticated users upload portfolio images" on storage.objects for insert to authenticated with check (bucket_id = 'portfolio-images');
create policy "Authenticated users manage portfolio images" on storage.objects for update to authenticated using (bucket_id = 'portfolio-images');
create policy "Authenticated users delete portfolio images" on storage.objects for delete to authenticated using (bucket_id = 'portfolio-images');
