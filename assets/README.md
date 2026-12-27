# Assets — Placement Instructions

This folder stores all static assets. Everything currently ships with the
project so the site works with **zero configuration**. Replace items as your
branding becomes available.

```
assets/
├── images/    og-image.png (Open Graph cover) + any photos you add later
├── icons/     favicon.svg + any extra UI icons
└── logo/      logo.svg (full lockup) + future logo variants
```

## 1. Replacing the logo

The current logo is a clean placeholder (diamond monogram + wordmark).
To use the real NEC PREP logo:

1. Overwrite `assets/logo/logo.svg` (keep the same file name), **or** drop a
   new file here such as `nec-prep-logo.png`.
2. The logo appears in **four places** inside `index.html`, all inline SVG:
   - Header brand (search for `class="brand"`)
   - Mobile navigation overlay (`mobile-nav-head`)
   - Footer brand (`brand-footer`)
   - Page loader mark (`loader-mark`)
3. Easiest approach: replace the inner `<svg>...</svg>` of each brand mark with
   `<img src="assets/logo/logo.svg" alt="NEC PREP logo" width="44" height="44">`
   (adjust size per location).

## 2. Favicon

- `assets/icons/favicon.svg` is referenced in `<head>`:
  `<link rel="icon" type="image/svg+xml" href="assets/icons/favicon.svg">`
- Overwrite it with your own square SVG (modern browsers), or add a PNG and
  register it with: `<link rel="icon" type="image/png" href="assets/icons/favicon.png">`

## 3. Open Graph image

- `assets/images/og-image.png` (1200x630) is used by
  `og:image` / `twitter:image`. Replace it with a branded cover when available
  (keep the 1200x630 ratio).

## 4. Adding photographs or department imagery

- Place files in `assets/images/`.
- The department card illustrations are currently inline SVG in
  `index.html` (search for `dept-media`). To swap in a photo, replace the
  `<svg>...</svg>` inside `.dept-media` with:

```html
<img src="assets/images/civil-portal.jpg"
     alt="Civil engineering structures representing the Civil portal"
     loading="lazy" decoding="async" width="800" height="480">
```

- Always use `loading="lazy"` and `decoding="async"` on added images, and
  describe the image in `alt` text.
