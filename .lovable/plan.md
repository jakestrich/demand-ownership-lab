

# Add Real Authentication with Supabase

## Overview

Replace the placeholder login with real Supabase auth (email/password + Google OAuth). Unauthenticated visitors landing on `app.growth.bio` see the login page. Authenticated users go to `/overview`.

## Prerequisites (You Do)

1. **Connect your Supabase project** -- I'll prompt the Supabase integration in the next step
2. **Enable Google OAuth in Supabase Dashboard** -- Authentication > Providers > Google, add your Google Client ID and Secret ([Supabase docs](https://supabase.com/docs/guides/auth/social-login/auth-google))
3. **Set redirect URL** in Google Cloud Console: `https://<your-supabase-ref>.supabase.co/auth/v1/callback`

## Database Setup (Migrations)

### 1. Profiles table
```sql
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text,
  avatar_url text,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Users read own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id);
```

### 2. Auto-create profile on signup (trigger)
```sql
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

### 3. User roles table (for admin panel access)
```sql
create type public.app_role as enum ('admin', 'moderator', 'user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
```

## Code Changes

### 1. Supabase client setup
- Create `src/integrations/supabase/client.ts` with the Supabase JS client

### 2. Auth context (`src/contexts/AuthContext.tsx`)
- `AuthProvider` wrapping the app
- `onAuthStateChange` listener (set up before `getSession()`)
- Exposes `user`, `session`, `signIn`, `signUp`, `signInWithGoogle`, `signOut`, `loading`

### 3. Login page (`src/pages/Login.tsx`)
- Replace `LoginPlaceholder` with real auth
- Email + password form (keep existing dark theme styling)
- "Sign in with Google" button with Google icon
- "Forgot password?" link triggering `resetPasswordForEmail`
- Toggle to "Create account" mode for signup
- Error handling with toast messages

### 4. Password reset page (`src/pages/ResetPassword.tsx`)
- Route: `/reset-password`
- Checks for `type=recovery` in URL hash
- Form to set new password via `updateUser({ password })`

### 5. Protected routes (`src/components/ProtectedRoute.tsx`)
- Wrapper that checks `session` from AuthContext
- Redirects to `/login` if unauthenticated
- Shows loading skeleton while checking session

### 6. Route updates (`src/App.tsx`)
- Wrap dashboard routes in `<ProtectedRoute>`
- Add `/reset-password` route
- Root `/` redirects to `/overview` (ProtectedRoute handles the auth gate)
- `/login` redirects to `/overview` if already authenticated

### 7. Dashboard integration
- Update `DashboardTopBar` to show user name/avatar from profile
- Wire up the existing sign-out button to `signOut()`
- Update `LoginPlaceholder` navigate from `/app/overview` to `/overview`

## What This Does NOT Include
- Admin role enforcement on the admin panel (can add next)
- Email verification flow customization
- Invite-only signup restrictions

