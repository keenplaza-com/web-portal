# KeenPlaza Web Portal

KeenPlaza's own marketing/advertisement site. Its only job is bringing in leads: businesses
that may become tenants
([ADR 0016](../docs/02_ADR/0016-client-roles-marketing-site-and-tenant-storefront.md)).
Public, no login.

## Status

Thirteen pages: home, features and its six areas, use cases, pricing, privacy, terms, contact.

| To change | Edit |
|---|---|
| Home, use cases, pricing and FAQ copy | `src/content.ts` |
| The six pages under `/features` | `src/features.ts` |
| A page's title or search description, or a new page | `src/routes.tsx` |
| Screenshots | `scripts/screens.mjs` (run steps at the top of the file) |

`npm run build` writes one HTML file per page, plus `404.html` and `sitemap.xml`, then runs
`scripts/check-site.mjs`. The check fails the build on a dead link, a repeated title, a picture without alt text
or over 200 KB, and claims the product cannot keep. The lead form (public `POST /v1/leads`) is the only API call.

`.env`: `VITE_GATEWAY_URL`, `VITE_ADMIN_URL`, `VITE_SITE_URL`, `VITE_CONTACT_PHONE`.

## Run

```bash
cd ../../kvcl && npm run build
cd ../plaza/web-portal
npm install
npm run dev     # http://localhost:5175
```

## Target stack

React 19 + Vite + TypeScript, using `kvcl` (`../../kvcl`).

## Deploy (Vercel — keenplaza.com)

Hosted on Vercel, like keenvector.in; the domains stay registered at Hostinger. Vercel builds every push
to `master` using `vercel.json`: it clones the public kvcl repo into `.kvcl`, points the dependency at it
(only on Vercel — locally it stays `../../kvcl`), and builds with `.env.production`: `https://keenplaza.com`,
the public API `https://api.keenplaza.com` (lead form on), admin `https://admin.keenplaza.com`, and
KeenVector's chat widget for the Keenplaza tenant's site `keen-plaza-com` (`src/main.tsx`).

Two Vercel projects build the same repo: `keenplaza-com` → `keenplaza.com` (the live site) and
`keenplaza-web` → `keenplaza.in`. `.env.production` targets `keenplaza.com`, so canonical links, "Store
login" and the lead form point at `.com` from both.

DNS at Hostinger (hPanel → Domains → DNS): either nameservers `ns1.vercel-dns.com` / `ns2.vercel-dns.com`
(as keenvector.in does), or the A / CNAME records the Vercel Domains page shows.
