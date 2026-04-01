# Add Briefings View

## Overview
Add a "Briefings" module — an AI-generated weekly briefing view accessible from the sidebar between Outreach and Admin, at `/briefings`.

## New Files

### 1. `src/dashboard/mocks/briefingMocks.ts`
Mock data for briefings. Each briefing has: `id`, `week_start`, `week_end`, `generated_at`, `slack_delivered` (boolean), and sections:
- `top_signals`: array of `{ title, source, relevance_score, summary }`
- `campaign_performance`: array of `{ name, spend, conversions, spend_change, conversions_change }` (positive = up, negative = down)
- `pipeline_changes`: `{ new_deals: [], stage_movements: [], closed_won: [], closed_lost: [] }`
- `competitive_moves`: array of `{ competitor, summary }`
- `recommended_actions`: array of `{ id, action, priority, status }` (status: pending/completed)

Include 3 mock briefings (current week + 2 previous weeks).

### 2. `src/dashboard/hooks/useBriefings.ts`
- `useBriefings(slug)` — calls `GET /api/clients/{slug}/briefings`, falls back to mock data with `isMock` flag (same pattern as other hooks)
- `useGenerateBriefing(slug)` — `useMutation` calling `POST /api/clients/{slug}/briefings/generate` via `apiFetch`, invalidates `["briefings", slug]` on success

### 3. `src/dashboard/views/Briefings.tsx`
Full view with:
- **Header row**: "Weekly Briefings" title + gold "Generate Briefing" button (top right). Button calls generate mutation, shows spinner during loading.
- **Empty state**: If no briefings, show empty state with Newspaper icon, "Your first weekly briefing will be generated on Monday", and "Generate Now" gold button.
- **Latest briefing card** (top, prominent):
  - Header: week range + generated timestamp + Slack delivery badge (green "Sent to Slack" or gray "Not sent")
  - Five sections as Cards/collapsible areas:
    - **Top Signals**: list items with relevance score badges (colored like Signals view)
    - **Campaign Performance**: table/list with WoW arrows (green ArrowUp / red ArrowDown from lucide)
    - **Pipeline Changes**: grouped lists for new deals, stage movements, closed
    - **Competitive Moves**: list of competitor + summary
    - **Recommended Actions**: list with priority badges + "Take Action" buttons (toast on click for now)
- **Previous briefings timeline**: below the latest, rendered as collapsible cards sorted by week descending. Each card shows week range in trigger, full sections when expanded.
- Uses `MockDataBanner` for mock fallback indicator.

## Modified Files

### 4. `src/dashboard/layout/DashboardSidebar.tsx`
- Import `Newspaper` from lucide-react
- Add `{ title: "Briefings", path: "/briefings", icon: Newspaper }` between Outreach and Admin in `navItems`

### 5. `src/App.tsx`
- Import `Briefings` from `./dashboard/views/Briefings`
- Add `<Route path="briefings" element={<Briefings />} />` inside the dashboard layout routes

## Briefing Type
Add to `src/dashboard/types/dashboard.ts`:
```typescript
export interface Briefing {
  id: string;
  week_start: string;
  week_end: string;
  generated_at: string;
  slack_delivered: boolean;
  top_signals: BriefingSignal[];
  campaign_performance: BriefingCampaignPerf[];
  pipeline_changes: BriefingPipelineChanges;
  competitive_moves: BriefingCompetitiveMove[];
  recommended_actions: BriefingAction[];
}
```
Plus sub-interfaces for each section.

## Files Summary
- 3 new: `briefingMocks.ts`, `useBriefings.ts`, `Briefings.tsx`
- 3 modified: `DashboardSidebar.tsx`, `App.tsx`, `dashboard/types/dashboard.ts`
