# eCourier site

The eCourier marketing site. Arabic first (`/`, RTL), English second (`/en/`).

Static HTML and CSS, no build step. Deployed on Cloudflare Pages as a direct upload, so what is in
this repository is what gets served.

- `index.html` - Arabic homepage (`lang="ar" dir="rtl"`)
- `en/index.html` - English homepage
- `assets/styles.css` - one stylesheet for both languages, logical properties so RTL and LTR share it
- `assets/brand/` - logo and icon taken from the eCourier app (`public/brand/`)
- `_headers` - Cloudflare Pages response headers

Design tokens (colours, radii, shadows, type) mirror the app's `src/app/globals.css`, so the product
and the site look like one thing. Fonts: Alexandria for Arabic, Lexend for Latin, as in the app.

Scope so far: homepage only. Product, pricing, about and contact pages come next.

The demo form has no receiving endpoint yet. It validates and then says plainly that nothing was
sent, rather than showing a false confirmation.
