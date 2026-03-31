-- Run this SQL in your Supabase dashboard SQL Editor
-- This creates the tables needed for the AI Client Intake Agent

-- Create leads table
create table leads (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  service_interest text not null,
  budget text,
  status text default 'new' check (status in ('new', 'qualified', 'not_fit', 'booked')),
  created_at timestamptz default now()
);

-- Create messages table
create table messages (
  id uuid default gen_random_uuid() primary key,
  lead_id uuid references leads(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  created_at timestamptz default now()
);

-- Create indexes for better query performance
create index messages_lead_id_idx on messages(lead_id);
create index messages_created_at_idx on messages(created_at);
create index leads_created_at_idx on leads(created_at);
create index leads_status_idx on leads(status);

-- Enable Row Level Security (RLS)
alter table leads enable row level security;
alter table messages enable row level security;

-- Create policies to allow all operations (for MVP - refine later)
create policy "Allow all operations on leads" on leads for all using (true);
create policy "Allow all operations on messages" on messages for all using (true);
