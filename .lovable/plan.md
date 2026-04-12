

# Unwrap API Response Envelope

## Overview
The backend wraps all responses in `{"data": ..., "pagination": {...}}`. Update `apiFetch` to automatically unwrap the `data` field so all hooks receive the expected shape.

## Change

### `src/dashboard/api/client.ts` — line 29
Replace `return res.json();` with:

```typescript
const json = await res.json();
return json.data !== undefined ? json.data : json;
```

This handles both envelope-wrapped responses (`{data: [...], pagination: {...}}`) and any simple responses that don't use the envelope pattern.

## Files Summary
- 1 modified: `src/dashboard/api/client.ts`

