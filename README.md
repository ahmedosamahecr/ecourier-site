# eCourier site

The eCourier marketing site: seven pages in Arabic (`/`, RTL) and the same seven in English (`/en/`).

Static HTML and CSS, no build step. Deployed on Cloudflare Pages as a direct upload, so what is in
this repository is what gets served.

Pages, each in `/` and `/en/`: home, `system/`, `couriers/`, `pricing/`, `faq/`, `about/`, `contact/`.

- `assets/v2.css`, `assets/v2.js` - one stylesheet and one script for both languages
- `assets/fonts.css` - self-hosted Arabic and Latin fonts
- `assets/img/` - product screenshots used across the pages
- `_headers` - Cloudflare Pages response headers

## Source history

This version was recovered on Dec 10, 2026 from the deployment that served it
(`https://ecourier-v2.pages.dev`). The build sources were lost with the workspace that produced
them. It replaces the previous single-page homepage (Dec 9, 2026).

## Known gap

The demo-request form on `contact/` posts to `/api/contact` on
`https://structure.ecourier-site.pages.dev`, a preview deployment that holds the only copy of that
Pages Function. The function source is not in this repository. Until it is rebuilt here, the form
depends on that preview staying up.
