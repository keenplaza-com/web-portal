// KeenPlaza prototype brand tokens. Single source for the MUI theme, the /system page and every mock.
export const C = {
  charcoal: '#000000',
  charcoal2: '#1E2025',
  teal: '#5B3DF5',
  tealDeep: '#4128C9',
  tealSoft: '#EFECFF',
  sand: '#C9820F',
  sandSoft: '#FBEFD9',
  bg: '#EDEEF1',
  card: '#FFFFFF',
  muted: '#676C77',
  line: '#DADDE3',
  terracotta: '#C4684A',
  sage: '#A9C1B1',
  blush: '#EBCFC4',
  ok: '#2F7D4F',
  warn: '#B7791F'
} as const

export const FONT = {
  // Anek Latin, as in the KeenPlaza admin and console; headings set it narrow (fontStretch 88%)
  display: "'Anek Latin Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  body: "'Anek Latin Variable', system-ui, -apple-system, 'Segoe UI', sans-serif"
} as const

export const RADIUS = { sm: 10, md: 16, lg: 24, xl: 32, pill: 999 } as const
export const SHADOW = {
  card: '0 1px 2px rgba(20,22,28,.06)',
  float: '0 2px 8px rgba(20,22,28,.10)',
  frame: '0 1px 3px rgba(20,22,28,.08)'
} as const
export const SPACE = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128] as const

/** Mix two #rrggbb colours: t=0 is a, t=1 is b. */
export function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [r1, g1, b1] = p(a)
  const [r2, g2, b2] = p(b)
  const h = (x: number) => Math.round(x).toString(16).padStart(2, '0')
  return `#${h(r1 + (r2 - r1) * t)}${h(g1 + (g2 - g1) * t)}${h(b1 + (b2 - b1) * t)}`
}
