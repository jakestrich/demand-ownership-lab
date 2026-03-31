

# Wire Dashboard to Real API with Mock Fallback

## Overview

Create a shared API client, add `VITE_API_BASE_URL` defaulting to the Railway URL, and update all data-fetching locations to call real endpoints first, falling back to mock data with a yellow banner.

## New Files

### 1. `src/dashboard/api/client.ts` — Shared API client
- Reads `import.meta.env.VITE_API_BASE_URL` (default: `https://web-production-08a83.up.railway.app`)
- Exports an `apiFetch<T>(path, options?)` function that:
  - Prepends the base URL
  - Gets the current Supabase session token via `supabase.auth.getSession()` and sets `Authorization: Bearer <token>`
  - On 401 response, redirects to `/login`
  - Throws on non-OK responses so React Query treats it as an error

### 2. `src/dashboard/components/MockDataBanner.tsx` — Yellow fallback banner
- Small component: yellow background bar with text "Showing sample data — connect integrations in Settings to see real data."
- Accepts a `visible` boolean prop

### 3. New hooks (extracted from inline queries in view files)
- `src/dashboard/hooks/usePipelineData.ts` — `GET /api/clients/{slug}/deals` + contacts
- `src/dashboard/hooks/useSignals.ts` — `GET /api/clients/{slug}/signals`
- `src/dashboard/hooks/useCompetitive.ts` — `GET /api/clients/{slug}/competitive`
- `src/dashboard/hooks/useOutreach.ts` — `GET /api/clients/{slug}/outreach`
- `src/dashboard/hooks/useAdminData.ts` — `GET /api/admin/clients`, `/api/admin/users`, `/api/admin/system/health`

## Modified Files

### 4. Update existing hooks
- **`useOverviewData.ts`** — Use `apiFetch`, catch errors and return mock data + `isMock: true` flag
- **`useCampaigns.ts`** — Same pattern
- **`useCampaignDetail.ts`** — Same pattern

### 5. Update view components to use extracted hooks + show banner
- **`Pipeline.tsx`** — Replace inline `useQuery` with `usePipelineData` hook
- **`Signals.tsx`** — Replace inline `useQuery` with `useSignals` hook
- **`Competitive.tsx`** — Replace inline `useQuery` with `useCompetitive` hook
- **`Outreach.tsx`** — Replace inline `useQuery` with `useOutreach` hook

### 6. Update admin views
- **`AdminOverview.tsx`** — Use `useAdminData` hook instead of direct mock imports
- **`AdminUsers.tsx`** — Use `useAdminData` hook
- **`AdminSystem.tsx`** — Use `useAdminData` hook

### 7. Environment variable
- Add `VITE_API_BASE_URL=https://web-production-08a83.up.railway.app` (note: the `.env` file is auto-managed, so this will be set via the app's env config or default in the API client code)

## Hook Pattern (all hooks follow this)

```typescript
import { apiFetch } from "../api/client";
import { mockData } from "../mocks/...";

export function useXxx(slug: string) {
  return useQuery({
    queryKey: ["xxx", slug],
    queryFn: async () => {
      try {
        const data = await apiFetch<T>(`/api/clients/${slug}/xxx`);
        return { data, isMock: false };
      } catch {
        return { data: mockData, isMock: true };
      }
    },
  });
}
```

Views then render `<MockDataBanner visible={result?.isMock} />` at the top.

## Files Changed Summary
- 1 new: `src/dashboard/api/client.ts`
- 1 new: `src/dashboard/components/MockDataBanner.tsx`
- 5 new hooks: `usePipelineData`, `useSignals`, `useCompetitive`, `useOutreach`, `useAdminData`
- 3 updated hooks: `useOverviewData`, `useCampaigns`, `useCampaignDetail`
- 7 updated views: `Pipeline`, `Signals`, `Competitive`, `Outreach`, `AdminOverview`, `AdminUsers`, `AdminSystem`

