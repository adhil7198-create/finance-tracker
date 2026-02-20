-- Create the expenses table
create table expenses (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  amount numeric not null,
  category text not null,
  date date not null,
  note text
);

-- Create the savings table
create table savings (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  amount numeric not null,
  category text, -- e.g., 'Emergency Fund', 'Investments'
  date date not null,
  note text
);

-- Enable RLS (Row Level Security)
alter table expenses enable row level security;
alter table savings enable row level security;

-- Create policy to allow all access for now (since no auth is implemented yet)
-- Note: In a production app with auth, you would restrict this to auth.uid() = user_id
create policy "Allow public access for now" on expenses for all using (true);
create policy "Allow public access for now" on savings for all using (true);
