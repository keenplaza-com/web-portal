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
React 19, TypeScript, Material UI, Motion for React (GSAP is still installed; no scroll scenes run), kvcl (logo and theme presets only).
kvcl CSS is loaded in a low-priority cascade layer so MUI and prototype styles win.
Animation respects `prefers-reduced-motion`.

## Look (restyle 2026-12-19)

The site now shares the KeenPlaza admin and console identity instead of the cream-and-serif look:

- **Type:** Anek Latin. Headings are set narrow (88% wide, weight 650); body text is regular width.
- **Colour:** white and `#EDEEF1` grounds, black ink, KeenPlaza violet `#5B3DF5` for actions, and
  marigold `#C9820F` as the one accent. The illustrations keep their own colours.
- **Removed:**
  - the eyebrow above every heading and the coloured last line in headings
  - the hero's sand circle, arch and floating order chips
  - arrows on buttons, pill buttons and hover lifts
  - the floating pill nav, now a plain white bar
  - the "orders today" count-up figures
- **Motion removed:** every scroll-built effect (line reveals, scrubbed progress lines, staggered
  fade-ins) and Lenis smooth scroll.
- **Motion kept:** only where a visitor acts: feature tabs, the theme and corner picker, the cart,
  quick view and the date picker demos.

Product screens reserve their height before they measure (`Scaled` uses `aspect-ratio`), so
they no longer shift the page.

## Routes (hash router)
`/` home, `platform`, `features`, `pricing`, `use-cases`, `concepts/{merchant,products,orders,store-builder}`,
`storefront/{tenant,fashion,rental}`, `system` (tokens and components), `previews` (desktop, tablet, mobile).

Pricing tiers other than early access are concept only.
