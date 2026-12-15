# Hope Institute website

Next.js 15 (App Router, TypeScript). No database: the apply and contact forms validate on the server and hand the
details to WhatsApp.

## Run

    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin, used for canonical URLs, the sitemap and social tags. On Vercel it falls back to the production domain automatically. |

## Endpoints

- `POST /api/applications`, `POST /api/contact`: validate input, rate-limited, return a WhatsApp link.
- `GET /api/health`: liveness check.
- `/sitemap.xml`, `/robots.txt`.

## Testing with PageSpeed Insights

PageSpeed Insights needs a public URL. Deploy (for example to Vercel), set `NEXT_PUBLIC_SITE_URL`, then test the
deployed address at https://pagespeed.web.dev/.
