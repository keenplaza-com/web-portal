# KeenPlaza Web Portal

KeenPlaza's own marketing/advertisement site. Its only job is bringing in leads: businesses
that may become tenants
([ADR 0016](../docs/02_ADR/0016-client-roles-marketing-site-and-tenant-storefront.md)).
Public, no login.

## Status

Built 2026-09-17: one page in `src/App.tsx` — hero, features, plans, contact form. Since 2026-12-19
scroll-driven sections live in `src/Showcase.tsx` (see your store, order flow, store gallery), with GSAP,
Motion and Lenis set up in `src/motion.ts`. The form is
the only API call (`leadsApi.create` → public `POST /v1/leads`); leads are worked in the super
admin portal (Leads → contacted / drop / Convert to tenant). Copy comes from
`keenplaza-claude/README.md`; edit the `FEATURES` and `PLANS` arrays to change it. `.env`:
`VITE_GATEWAY_URL`, `VITE_ADMIN_URL` (the "Store login" link).

## Run

```bash
cd ../kvcl/plaza && npm run build
cd ../web-portal
npm install
npm run dev     # http://localhost:5175
```

## Target stack

React 19 + Vite + TypeScript, using [`kvcl/plaza`](../kvcl/plaza).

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
