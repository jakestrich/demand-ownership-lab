

# Add Privacy Policy Page at /privacy

## Overview
Create a standard privacy policy page for Growth Bio at `/privacy`, excluded from search engine indexing via a `noindex` meta tag and `robots.txt` update.

## Changes

### 1. Create `src/pages/Privacy.tsx`
A clean, readable privacy policy page with:
- `noindex, nofollow` meta tag via React Helmet (prevents search indexing)
- Header with Growth Bio logo linking back to home
- Standard privacy policy template filled in for "Growth Bio" covering:
  - Information collected
  - How information is used
  - Cookies
  - Third-party services
  - Data security
  - Children's privacy
  - Changes to the policy
  - Contact information
- Minimal footer with copyright
- Consistent styling using existing design system (container-narrow, section-padding, typography classes)

### 2. Update `src/App.tsx`
Add route: `<Route path="/privacy" element={<Privacy />} />`

### 3. Update `public/robots.txt`
Add `Disallow: /privacy` to keep it out of search crawlers as an extra layer beyond the meta tag.

## Technical Notes
- Uses the same `Helmet` pattern from `react-helmet-async` already in use on the Index page
- No new dependencies required
- Page is visually standalone (no full site header/footer nav) -- just logo + back link, keeping it simple and separate from the marketing site
