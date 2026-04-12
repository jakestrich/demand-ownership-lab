

## Problem

The date range picker component returns `null`, and the drill-down hooks (`useDateRange.ts`, `useDrillDown.ts`) don't exist — they were lost during earlier edits. The Campaigns page has no expandable rows and no date filtering. On mobile (393px viewport), these features need to work well.

## Plan

### 1. Create `useDateRange` hook
- State: `{ startDate, endDate, preset }` with preset options (Last 7 days, This week, Last week, This month, Last month, Last 30 days (default), Last 90 days, Last 180 days, YTD, Last year, Custom)
- Helper to compute start/end dates from preset
- Return `{ startDate, endDate, preset, setPreset, setCustomRange, queryString }` where `queryString` = `?startDate=...&endDate=...`

### 2. Build mobile-friendly `DateRangePicker` component
- Uses a Popover with preset list + custom date inputs
- Trigger button shows formatted range (e.g. "Mar 12 – Apr 12") — compact enough for mobile
- On mobile (<768px): full-width button, popover aligned to start
- On desktop: sits in a flex row alongside tabs
- Uses shadcn Calendar with `pointer-events-auto` for custom range

### 3. Update `useCampaigns` hook
- Accept optional `startDate`/`endDate` params
- Append as query params to API URL
- Include in `queryKey` so data refetches on change

### 4. Create `useDrillDown` hooks
- `useAdGroups(slug, campaignId, startDate?, endDate?)` → `GET /api/campaigns/{slug}/google/{campaignId}/adgroups`
- `useAds(slug, campaignId, adGroupId, startDate?, endDate?)` → `GET .../adgroups/{adGroupId}/ads`
- `useKeywords(slug, campaignId, adGroupId, startDate?, endDate?)` → `GET .../adgroups/{adGroupId}/keywords`
- `useLinkedInCreatives(slug, campaignId)` → `GET /api/campaigns/{slug}/linkedin/{campaignId}/creatives`
- All use `useQuery` with `enabled: !!campaignId` (lazy load on expand)

### 5. Rewrite Campaigns page with drill-down + date range
- Date picker + tabs in a responsive flex header (stacks vertically on mobile)
- Google tab: campaign rows are clickable, expand to show ad groups table (indented)
  - Ad group rows expand to show tabs: "Ads" and "Keywords"
  - Each level loads on click with inline spinner
  - Chevron rotates on expand
- LinkedIn tab: campaign rows expand to show creatives
- **Mobile optimizations:**
  - Tables use `overflow-x-auto` with horizontal scroll
  - On mobile, hide lower-priority columns (Conv, CTR, CPC) — show only Name, Status, Impressions, Clicks, Cost
  - Drill-down indentation reduced on mobile (12px/24px instead of 24px/48px)
  - Campaign names truncate with ellipsis on narrow screens

### 6. Update Overview page
- Add same `useDateRange` hook and `DateRangePicker`
- Pass date range to `useCampaigns` call
- KPI cards already use a 2-col grid on mobile (good)

### Files to create/edit
- **Create:** `src/dashboard/hooks/useDateRange.ts`, `src/dashboard/hooks/useDrillDown.ts`
- **Rewrite:** `src/dashboard/components/DateRangePicker.tsx`, `src/dashboard/views/Campaigns.tsx`
- **Edit:** `src/dashboard/hooks/useCampaigns.ts`, `src/dashboard/views/Overview.tsx`
- **No changes to:** `src/api/client.ts`, auth, routing

