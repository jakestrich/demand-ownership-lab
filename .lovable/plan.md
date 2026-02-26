

# Update Social Sharing Preview Image

## Changes
Regenerate `public/og-image.png` (1200x630) with:
- **White background** instead of dark navy
- **Full growthbio logo** centered (using the uploaded logo file)
- **"Growth Marketing for Life Sciences"** in brown (#1C1814) text underneath the logo

## Technical Details
- Use the uploaded logo (`user-uploads://growthbio_Logo_Full_Color-3.png`) as the source
- Edit/generate a new 1200x630 social card via image generation
- Save to `public/og-image.png` (replacing the current version)
- No changes needed to `index.html` -- meta tags already point to this file

