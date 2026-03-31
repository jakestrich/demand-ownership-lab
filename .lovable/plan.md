

# Convert Remixed Project to Dashboard App

## What Changes

This project becomes the standalone dashboard app (future `app.growth.bio`). The only change is removing the `/app` prefix from all routes so the dashboard lives at the root.

**No files are deleted.** The landing page and marketing components stay for now — they won't interfere since `/` will redirect to `/overview`.

## Files to Edit

### 1. `src/App.tsx`
- Remove `Index`, `Privacy` page imports and their routes
- Change `/app/login` → `/login`, `/app/onboarding` → `/onboarding`
- Move `DashboardLayout` to `path="/"` with child routes unchanged
- Root `/` redirects to `/overview`

### 2. `src/dashboard/layout/DashboardSidebar.tsx`
- Strip `/app` prefix from all `navItems` paths (e.g. `/app/overview` → `/overview`)
- Update logo link from `/app/overview` → `/overview`
- Update active state check from `/app/admin` → `/admin`

### 3. `src/dashboard/layout/DashboardTopBar.tsx`
- Strip `/app` prefix from all `pageTitles` keys

### 4. `src/dashboard/views/admin/AdminPanel.tsx`
- Strip `/app` prefix from tab paths and default tab fallback

### 5. `src/dashboard/views/CampaignDetail.tsx`
- Update two links from `/app/campaigns` → `/campaigns`

### 6. `src/dashboard/views/Campaigns.tsx`
- Update navigate call from `/app/campaigns/${id}` → `/campaigns/${id}`

### 7. `src/dashboard/views/DashboardSettings.tsx`
- Update onboarding navigate from `/app/onboarding` → `/onboarding`

### 8. `src/dashboard/views/admin/AdminOverview.tsx`
- Update navigate from `/app/overview` → `/overview`

### 9. `src/dashboard/components/EmptyState.tsx`
- Update default `actionPath` from `/app/settings` → `/settings`

### 10. `src/pages/Onboarding.tsx`
- Update two navigates from `/app/overview` → `/overview`

All changes are simple find-and-replace of `/app/` → `/` in route strings across these 10 files.

