# KeenPlaza design prototype

An isolated, design-only prototype: visual wireframes, high-fidelity page concepts and scroll animation.
It uses sample data and drawn placeholders only. It does not call any API and imports nothing from `../src`.
The production site in the parent folder is untouched.

## Run

kvcl must be cloned next to this repo and built first (`file:../../../kvcl`).

    npm install
    npm run dev      # http://localhost:5180
    npm run build

## Stack
React 19, TypeScript, Material UI, GSAP + ScrollTrigger, Motion for React, kvcl (logo and theme presets only).
kvcl CSS is loaded in a low-priority cascade layer so MUI and prototype styles win.
Animation respects `prefers-reduced-motion`.

## Routes (hash router)
`/` home, `platform`, `features`, `pricing`, `use-cases`, `concepts/{merchant,products,orders,store-builder}`,
`storefront/{tenant,fashion,rental}`, `system` (tokens and components), `previews` (desktop, tablet, mobile).

Pricing tiers other than early access are concept only.
