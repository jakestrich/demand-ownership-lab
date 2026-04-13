

## Signals Page: Sort Dropdown + Last Refreshed Timestamp

### Changes to `src/dashboard/views/Signals.tsx`

**1. Add sort state and sorted signals logic**
- New state: `sortBy` with type `"newest" | "oldest" | "relevant"`, default `"newest"`
- Sort the `signals` array in a `useMemo` before slicing for `visibleSignals`:
  - `newest`: sort by `published_at` descending
  - `oldest`: sort by `published_at` ascending
  - `relevant`: sort by `relevance_score` descending

**2. Add sort dropdown in the toolbar row**
- Place a `<select>` (or styled dropdown) between the source filter pills and the Refresh button
- Options: "Newest First", "Oldest First", "Most Relevant"
- Styled to match the dark theme: muted bg, border, foreground text, gold border on focus

**3. Add "Last refreshed" line below the summary bar**
- Derive the most recent `fetched_at` from the signals array
- Display as: `"Last refreshed: 2 minutes ago"` using `formatDistanceToNow`
- Style: 11px, muted-foreground, below the source badges row
- If no signals or no `fetched_at`, show nothing

### No other files changed

