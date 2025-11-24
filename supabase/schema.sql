-- ============================================
-- PERSONAL FINANCE DASHBOARD - DATABASE SCHEMA
-- ============================================

-- Enable UUID extension (for generating unique IDs)
create extension if not exists "uuid-ossp";

-- ============================================
-- 1. PROFILES TABLE
-- ============================================
-- Extends Supabase's built-in auth.users table
-- Stores additional user information

create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table profiles enable row level security;

-- RLS Policies for profiles:
-- Users can view their own profile
create policy "Users can view own profile"
  on profiles for select
  using (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile"
  on profiles for update
  using (auth.uid() = id);

-- Users can insert their own profile (happens after signup)
create policy "Users can insert own profile"
  on profiles for insert
  with check (auth.uid() = id);


-- ============================================
-- 2. CATEGORIES TABLE
-- ============================================
-- Stores transaction categories (customizable per user)

create table categories (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  type text not null check (type in ('income', 'expense')),
  color text default '#6366f1', -- Tailwind indigo-500
  icon text default '💰',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table categories enable row level security;

-- RLS Policies for categories:
-- Users can only view their own categories
create policy "Users can view own categories"
  on categories for select
  using (auth.uid() = user_id);

-- Users can create their own categories
create policy "Users can create own categories"
  on categories for insert
  with check (auth.uid() = user_id);

-- Users can update their own categories
create policy "Users can update own categories"
  on categories for update
  using (auth.uid() = user_id);

-- Users can delete their own categories
create policy "Users can delete own categories"
  on categories for delete
  using (auth.uid() = user_id);


-- ============================================
-- 3. TRANSACTIONS TABLE
-- ============================================
-- Core table storing all financial transactions

create table transactions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  category_id uuid references categories on delete set null,
  amount decimal(10, 2) not null check (amount > 0),
  description text,
  transaction_date date not null default current_date,
  type text not null check (type in ('income', 'expense')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table transactions enable row level security;

-- RLS Policies for transactions:
-- Users can only view their own transactions
create policy "Users can view own transactions"
  on transactions for select
  using (auth.uid() = user_id);

-- Users can create their own transactions
create policy "Users can create own transactions"
  on transactions for insert
  with check (auth.uid() = user_id);

-- Users can update their own transactions
create policy "Users can update own transactions"
  on transactions for update
  using (auth.uid() = user_id);

-- Users can delete their own transactions
create policy "Users can delete own transactions"
  on transactions for delete
  using (auth.uid() = user_id);


-- ============================================
-- 4. BUDGETS TABLE
-- ============================================
-- Stores budget limits for spending categories

create table budgets (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users on delete cascade not null,
  category_id uuid references categories on delete cascade not null,
  amount decimal(10, 2) not null check (amount > 0),
  period text not null check (period in ('weekly', 'monthly', 'yearly')),
  start_date date not null,
  end_date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,

  -- Ensure end_date is after start_date
  constraint valid_date_range check (end_date > start_date)
);

-- Enable Row Level Security
alter table budgets enable row level security;

-- RLS Policies for budgets:
-- Users can only view their own budgets
create policy "Users can view own budgets"
  on budgets for select
  using (auth.uid() = user_id);

-- Users can create their own budgets
create policy "Users can create own budgets"
  on budgets for insert
  with check (auth.uid() = user_id);

-- Users can update their own budgets
create policy "Users can update own budgets"
  on budgets for update
  using (auth.uid() = user_id);

-- Users can delete their own budgets
create policy "Users can delete own budgets"
  on budgets for delete
  using (auth.uid() = user_id);


-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
-- Speed up common queries

-- Index on user_id for fast filtering by user
create index categories_user_id_idx on categories(user_id);
create index transactions_user_id_idx on transactions(user_id);
create index budgets_user_id_idx on budgets(user_id);

-- Index on transaction_date for date-range queries
create index transactions_date_idx on transactions(transaction_date desc);

-- Index on category_id for JOIN operations
create index transactions_category_id_idx on transactions(category_id);
create index budgets_category_id_idx on budgets(category_id);


-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Function to automatically create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to call function on new user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ============================================
-- SEED DATA (Optional - for testing)
-- ============================================
-- Uncomment this section after you create your first user account

/*
-- Get your user ID from Supabase Dashboard -> Authentication -> Users
-- Replace 'YOUR_USER_ID' with your actual UUID

-- Insert default categories
insert into categories (user_id, name, type, color, icon) values
  ('YOUR_USER_ID', 'Salary', 'income', '#10b981', '💵'),
  ('YOUR_USER_ID', 'Freelance', 'income', '#34d399', '💼'),
  ('YOUR_USER_ID', 'Groceries', 'expense', '#ef4444', '🛒'),
  ('YOUR_USER_ID', 'Rent', 'expense', '#dc2626', '🏠'),
  ('YOUR_USER_ID', 'Transportation', 'expense', '#f59e0b', '🚗'),
  ('YOUR_USER_ID', 'Entertainment', 'expense', '#8b5cf6', '🎬'),
  ('YOUR_USER_ID', 'Utilities', 'expense', '#6366f1', '💡'),
  ('YOUR_USER_ID', 'Healthcare', 'expense', '#ec4899', '🏥');
*/
