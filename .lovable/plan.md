

# Fix Social Sharing Preview

## Problem
The site has no `og:image` or `twitter:image` meta tags. When shared on LinkedIn, Slack, Twitter, or iMessage, the link preview either shows no image or grabs something random from the page.

## Solution

### Step 1: Create a social sharing image
Create a simple 1200x630 OG image using an SVG-based approach rendered to a static file. Since we can't generate raster images directly, we'll add a clean HTML-based OG image page and use an external service, OR we'll reference the existing logo as a fallback.

**Practical approach:** Use the existing logo (`/src/assets/growthbio-logo.png`) copied to `public/og-image.png` so it's publicly accessible, then reference it in meta tags.

However, for a proper 1200x630 social card, we'll create a simple static SVG in `public/og-image.svg` with the Growth Bio branding and tagline. Most platforms support SVG, but for maximum compatibility we should use PNG. Since we can't generate PNGs programmatically, the best approach is:

**Option A (recommended):** Reference the existing logo as the OG image for now, and add proper meta tags. The user can later replace it with a designed 1200x630 card.

### Step 2: Update `index.html` meta tags

Add the following tags:

```html
<meta property="og:image" content="https://growth.bio/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:image" content="https://growth.bio/og-image.png" />
```

### Step 3: Copy logo to public folder

Copy or create a reference image at `public/og-image.png`. We'll use the existing `growthbio-logo.png` as a temporary OG image until a proper 1200x630 social card is designed.

## Files Modified
1. `index.html` -- Add og:image and twitter:image meta tags
2. `public/og-image.png` -- Copy existing logo as temporary social preview image

## Note
For the best social sharing experience, you'll want to eventually create a proper 1200x630px social card with your logo, tagline, and brand colors. The logo alone will work but won't look as polished as a purpose-built card. You can design one in Figma or Canva and drop it into `public/og-image.png`.
