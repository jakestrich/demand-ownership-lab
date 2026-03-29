

# Phase 1: Dashboard Shell + Overview View

Build the foundation of the Client Intelligence Dashboard at `/app/*` routes, coexisting with the existing marketing site at `/`.

---

## What Gets Built

1. **Dark theme for dashboard** -- new CSS variables scoped to a `.dashboard` wrapper using Padres Brown (#2F241D) as base, white text, gold accents
2. **Dashboard layout** -- collapsible sidebar (240px/64px), sticky top bar with page title + date range picker + user avatar, main content area
3. **Routing structure** -- `/app` redirects to `/app/overview`, all 7 nav items route to placeholder pages
4. **Client selector** -- dropdown at top of sidebar with mock client list, selected client stored in React context
5. **Overview page** -- 4 KPI cards, campaign performance chart (Recharts area), top campaigns table, recent signals feed, open recommendations list
6. **Placeholder login page** -- `/app/login` with styled form (no real auth), redirects to `/app/overview`
7. **Mock data layer** -- realistic mock data matching FastAPI response shapes, with React Query hooks that can be swapped to real endpoints later

---

## New Dependencies

- `@tanstack/react-table` -- sortable/filterable data tables

---

## File Structure

```text
src/
  contexts/
    ClientContext.tsx          -- selected client state + provider
  dashboard/
    layout/
      DashboardLayout.tsx      -- sidebar + topbar + content wrapper
      DashboardSidebar.tsx     -- nav links, logo, client selector, collapse toggle
      DashboardTopBar.tsx      -- page title, date range picker, notifications, avatar
    views/
      Overview.tsx             -- KPI cards + charts + tables + signals
      Campaigns.tsx            -- placeholder
      Pipeline.tsx             -- placeholder
      Signals.tsx              -- placeholder
      Competitive.tsx          -- placeholder
      Outreach.tsx             -- placeholder
      DashboardSettings.tsx    -- placeholder
    components/
      KPICard.tsx              -- stat card with WoW change indicator
      CampaignChart.tsx        -- Recharts area chart (spend/conversions)
      TopCampaignsTable.tsx    -- sortable campaign table
      SignalsFeed.tsx          -- scrollable signal event list
      RecommendationsList.tsx  -- pending recommendations with approve/dismiss
      DateRangePicker.tsx      -- global date range filter
      ClientSelector.tsx       -- client dropdown
    hooks/
      useOverviewData.ts       -- React Query hook for overview endpoint
      useCampaigns.ts          -- React Query hook (stub)
    mocks/
      mockData.ts              -- all mock data in one file
    types/
      dashboard.ts             -- TypeScript interfaces for all API responses
  pages/
    DashboardApp.tsx           -- entry point, wraps routes in DashboardLayout
    LoginPlaceholder.tsx       -- styled login page (no auth)
```

---

## Technical Details

### Dark Theme
Add a `.dashboard` class on the dashboard wrapper div. Define dark-mode CSS variables in `index.css`:
- `--background: 24 25% 14%` (Padres Brown #2F241D)
- `--foreground: 0 0% 95%` (white text)
- `--card: 24 20% 18%` (slightly elevated surface)
- `--border: 24 15% 25%` (subtle borders)
- `--accent: 43 100% 57%` (gold #FFC425)
- Sidebar background slightly darker than main content

### Routing (App.tsx)
```
/app/login       -> LoginPlaceholder
/app             -> DashboardLayout wrapper
  /app/overview  -> Overview (default)
  /app/campaigns -> Campaigns (placeholder)
  /app/pipeline  -> Pipeline (placeholder)
  /app/signals   -> Signals (placeholder)
  /app/competitive -> Competitive (placeholder)
  /app/outreach  -> Outreach (placeholder)
  /app/settings  -> DashboardSettings (placeholder)
```

### Mock Data Strategy
Each React Query hook checks if the API is reachable. If not, returns mock data after a short delay (simulates loading). Hook structure:
```ts
const { data, isLoading, error } = useOverviewData(clientSlug, dateRange);
```
When ready to connect the real API, just update the fetch URL in each hook.

### Overview Layout
```text
┌─────────────────────────────────────────────┐
│  Total Spend  │ Conversions │ Pipeline │ Signals │  ← KPI cards
├───────────────────────────┬─────────────────┤
│                           │ Recent Signals  │
│  Campaign Performance     │ (scrollable)    │
│  Chart (area)             │                 │
│                           ├─────────────────┤
│  Top Campaigns Table      │ Open            │
│  (sortable)               │ Recommendations │
└───────────────────────────┴─────────────────┘
```

### Sidebar
- Uses shadcn Sidebar component with `collapsible="icon"`
- White growthbio logo at top
- Gold left border + gold text on active nav item
- Muted white/gray on inactive items
- Collapse toggle at bottom

---

## What's NOT in Phase 1
- Real authentication (Supabase)
- Campaign detail page
- Pipeline kanban / deal detail panel
- Signals filtering and discovered accounts
- Competitive comparison charts
- Outreach partner metrics and ad changes table
- Settings configuration forms
- Real API integration

These will be built in subsequent phases.

