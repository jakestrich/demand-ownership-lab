

# Wire Real Clients from Backend

## Overview
Fetch real clients from `GET /api/clients`, replace mock client list, add `X-Admin-Key` header to all API requests, and ensure all hooks use the selected client's slug from context.

## Changes

### 1. `src/dashboard/api/client.ts` — Add X-Admin-Key header
Add `"X-Admin-Key": "growthbio-sync-2026"` to every request alongside the Bearer token.

### 2. `src/dashboard/types/dashboard.ts` — Add `config` to Client
Add optional `config?: Record<string, unknown>` field to the `Client` interface.

### 3. `src/contexts/ClientContext.tsx` — Fetch real clients
- Use `useQuery` to call `GET /api/clients` via `apiFetch`
- Store fetched clients in state, fall back to mock clients on error
- Default `selectedClient` to the first client from the API response
- Expose `isLoading` from the context so views can show loading state while clients load

### 4. `src/dashboard/mocks/mockData.ts` — Update mock fallback clients
Update the mock client list to match the real client names: Labbit, Albert Invent, Artos AI, Service Insight (with appropriate slugs).

### 5. All hooks already receive `slug` as a parameter and views already pass `selectedClient.slug`
Verified: `Overview.tsx`, `Campaigns.tsx`, `Signals.tsx`, `Briefings.tsx` etc. all call `useClient()` and pass `selectedClient.slug` to hooks. No changes needed in hooks or views — switching clients in the selector will trigger React Query refetches automatically since `slug` is part of the query key.

## Files Summary
- 1 modified: `src/dashboard/api/client.ts` (add X-Admin-Key)
- 1 modified: `src/dashboard/types/dashboard.ts` (add config field)
- 1 modified: `src/contexts/ClientContext.tsx` (fetch from API)
- 1 modified: `src/dashboard/mocks/mockData.ts` (update fallback names)

