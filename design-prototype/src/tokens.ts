// KeenPlaza prototype brand tokens. Single source for the MUI theme, the /system page and every mock.
export const C = {
  charcoal: '#242A2E',
  charcoal2: '#323A3F',
  teal: '#367C78',
  tealDeep: '#24524F',
  tealSoft: '#DCEBE9',
  sand: '#D9A66C',
  sandSoft: '#F4E7D5',
  bg: '#FAF9F6',
  card: '#FFFFFF',
  muted: '#566066',
  line: '#E6E2D9',
  terracotta: '#C4684A',
  sage: '#A9C1B1',
  blush: '#EBCFC4',
  ok: '#2F7D4F',
  warn: '#B7791F'
} as const

export const FONT = {
  display: "'Fraunces Variable', Georgia, 'Times New Roman', serif",
  body: "'Inter Variable', system-ui, -apple-system, 'Segoe UI', sans-serif"
} as const

export const RADIUS = { sm: 10, md: 16, lg: 24, xl: 32, pill: 999 } as const
export const SHADOW = {
  card: '0 1px 2px rgba(36,42,46,.05), 0 12px 32px -12px rgba(36,42,46,.14)',
  float: '0 24px 60px -20px rgba(36,42,46,.35)',
  frame: '0 40px 90px -30px rgba(36,42,46,.45)'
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
