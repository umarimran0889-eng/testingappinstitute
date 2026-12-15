# Deliberately slow branch (`bad-pagespeed`)

This branch exists to test tooling that finds and fixes web-performance, accessibility, best-practice and SEO
problems. The optimised version is on `main`. The problems below are seeded on purpose; this is the ground truth.

## Performance
- `public/images/campus-large.png` is a 7 MB, 2000x1300 PNG used (scaled down by CSS) on the home page, with no
  `width`/`height`, no modern format and no responsive sizes.
- The above-the-fold hero image is `loading="lazy"` (hurts LCP).
- Render-blocking resources in `<head>`: Google Fonts CSS with many families and weights, `legacy-theme.css`
  (550 KB, almost entirely unused), jQuery, moment.js and lodash (unminified) from CDNs, and `legacy-widgets.js`
  (1.1 MB, unminified, unused).
- A synchronous 600 ms busy loop in an inline `<head>` script, plus a 900 ms long task in `LegacyWidgets`
  (high Total Blocking Time).
- `LegacyWidgets` injects a banner 1.5 s after load, pushing content down (layout shift). Images without
  dimensions add more.
- Compression off (`compress: false`) and `Cache-Control: no-store` on images, logos, legacy assets and
  `/_next/static` (`next.config.mjs`).

## Accessibility
- Viewport disables zoom (`userScalable: false`, `maximumScale: 1`).
- Images without `alt` text; an empty button on the home page; inputs without labels on `/contact`.
- Low-contrast text (`--muted` and lead/card text), and tiny font sizes (9 to 10 px).
- Heading level skipped (`h4` after `h1`); skip-to-content link removed.

## Best practices
- `console.error` on every load and a failing request to `/analytics/collect.js` (404).
- Header logo is rendered at a distorted aspect ratio (300x30).

## SEO
- No meta description on any page; page title is just "Home" on the home page.
- Non-descriptive link text ("click here").
- Tiny text and tiny tap targets in the nav and footer.
