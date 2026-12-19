import { useId, type ReactNode } from 'react'
// Ported from design-prototype/src/Art.tsx: drawn product shapes, no photographs and no brands.
const C = { sand: '#C9820F', teal: '#5B3DF5', charcoal: '#000000', charcoal2: '#1E2025', tealSoft: '#EFECFF', terracotta: '#C4684A', sage: '#A9C1B1', blush: '#EBCFC4', sandSoft: '#FBEFD9' } as const
function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const [r1, g1, b1] = p(a)
  const [r2, g2, b2] = p(b)
  const h = (x: number) => Math.round(x).toString(16).padStart(2, '0')
  return `#${h(r1 + (r2 - r1) * t)}${h(g1 + (g2 - g1) * t)}${h(b1 + (b2 - b1) * t)}`
}

// Drawn product placeholders. Original SVG shapes on a soft backdrop: swap for photography later by
// replacing <ProductArt> with an <img> of the same aspect ratio.
export type Kind = 'tote' | 'dress' | 'blazer' | 'sneaker' | 'lamp' | 'vase' | 'watch' | 'bottle' | 'lehenga'

export const TONES = {
  sand: C.sand,
  teal: C.teal,
  charcoal: C.charcoal2,
  terracotta: C.terracotta,
  sage: C.sage,
  blush: C.blush,
  cream: '#E9DFCF',
  emerald: '#2E6B57',
  plum: '#6B3A55'
} as const
export type Tone = keyof typeof TONES

function shapes(kind: Kind, m: string, d: string, l: string, id: string): ReactNode {
  const g = `url(#g${id})`
  switch (kind) {
    case 'tote':
      return (
        <>
          <path d="M86 112 C86 46 154 46 154 112" fill="none" stroke={d} strokeWidth="9" strokeLinecap="round" />
          <path d="M54 112 H186 L198 250 H42 Z" fill={g} />
          <path d="M54 112 H186 L187 128 H53 Z" fill={d} opacity=".55" />
          <rect x="88" y="168" width="64" height="50" rx="7" fill="none" stroke={d} strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="120" cy="143" r="5" fill={C.sand} />
        </>
      )
    case 'dress':
      return (
        <>
          <path d="M99 30 L104 92 M141 30 L136 92" stroke={d} strokeWidth="5" strokeLinecap="round" />
          <path d="M92 90 Q120 112 148 90 L143 132 H97 Z" fill={g} />
          <path d="M97 128 H143 L198 250 H42 Z" fill={g} />
          <rect x="97" y="124" width="46" height="9" fill={d} opacity=".6" />
          <path d="M112 134 L92 250 M128 134 L148 250 M120 134 V250" stroke={d} strokeWidth="2" opacity=".35" />
        </>
      )
    case 'blazer':
      return (
        <>
          <path d="M68 62 L100 42 L120 74 L140 42 L172 62 L190 250 H50 Z" fill={g} />
          <path d="M108 60 L120 118 L132 60 Z" fill={l} />
          <path d="M100 42 L121 118 L94 128 L82 76 Z" fill={d} opacity=".7" />
          <path d="M140 42 L119 118 L146 128 L158 76 Z" fill={d} opacity=".7" />
          <circle cx="120" cy="150" r="4" fill={l} />
          <circle cx="120" cy="184" r="4" fill={l} />
          <path d="M70 200 H96 M144 200 H170" stroke={d} strokeWidth="3" strokeLinecap="round" />
        </>
      )
    case 'sneaker':
      return (
        <>
          <path d="M30 212 H212 Q220 212 218 226 Q215 242 198 242 H46 Q28 242 28 226 Z" fill={l} />
          <path d="M34 212 L40 150 Q44 138 62 142 L92 152 L112 118 Q152 122 172 158 Q208 166 214 212 Z" fill={g} />
          <path d="M34 212 L38 176 Q60 170 78 188 L96 212 Z" fill={d} opacity=".55" />
          <path d="M104 132 l20 16 M118 126 l20 16 M132 126 l18 16" stroke={l} strokeWidth="4" strokeLinecap="round" />
          <path d="M60 200 C100 170 160 170 204 196" fill="none" stroke={C.sand} strokeWidth="5" strokeLinecap="round" />
        </>
      )
    case 'lamp':
      return (
        <>
          <circle cx="120" cy="150" r="96" fill={`url(#glow${id})`} />
          <path d="M120 150 V232" stroke={d} strokeWidth="7" strokeLinecap="round" />
          <path d="M82 248 Q120 222 158 248 Z" fill={d} />
          <path d="M80 66 H160 L186 150 H54 Z" fill={g} />
          <ellipse cx="120" cy="66" rx="40" ry="7" fill={l} opacity=".7" />
        </>
      )
    case 'vase':
      return (
        <>
          <path d="M120 130 C112 80 96 60 82 42 M120 130 C124 76 140 50 152 30 M120 130 C132 96 168 84 186 76" stroke={C.sage} strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="82" cy="40" r="11" fill={C.blush} />
          <circle cx="152" cy="28" r="12" fill={C.sand} />
          <circle cx="188" cy="76" r="10" fill={C.blush} />
          <path d="M104 126 H136 C136 154 176 170 176 202 C176 238 152 254 120 254 C88 254 64 238 64 202 C64 170 104 154 104 126 Z" fill={g} />
          <ellipse cx="120" cy="126" rx="16" ry="5" fill={d} opacity=".7" />
        </>
      )
    case 'watch':
      return (
        <>
          <path d="M98 14 H142 L138 92 H102 Z" fill={d} />
          <path d="M102 188 H138 L142 266 H98 Z" fill={d} />
          <circle cx="120" cy="140" r="58" fill={g} />
          <circle cx="120" cy="140" r="46" fill={l} />
          <path d="M120 140 V108 M120 140 L142 152" stroke={C.charcoal} strokeWidth="4" strokeLinecap="round" />
          {[0, 90, 180, 270].map((a) => (
            <circle key={a} cx={120 + 38 * Math.sin((a * Math.PI) / 180)} cy={140 - 38 * Math.cos((a * Math.PI) / 180)} r="2.6" fill={C.charcoal} />
          ))}
          <rect x="176" y="132" width="9" height="16" rx="3" fill={d} />
        </>
      )
    case 'bottle':
      return (
        <>
          <path d="M82 36 H158 L168 198 Q168 214 152 214 H88 Q72 214 72 198 Z" fill={g} />
          <rect x="86" y="214" width="68" height="42" rx="8" fill="#F3F0EA" />
          <rect x="94" y="84" width="52" height="9" rx="3" fill={l} opacity=".9" />
          <rect x="102" y="102" width="36" height="5" rx="2.5" fill={l} opacity=".6" />
          <rect x="106" y="150" width="28" height="4" rx="2" fill={l} opacity=".5" />
        </>
      )
    case 'lehenga':
      return (
        <>
          <path d="M96 40 C58 96 70 190 60 250" fill="none" stroke={C.tealSoft} strokeWidth="9" strokeLinecap="round" opacity=".9" />
          <path d="M98 64 H142 L146 118 H94 Z" fill={d} />
          <path d="M94 114 H146 L216 250 H24 Z" fill={g} />
          <path d="M33 228 H207 L216 250 H24 Z" fill={C.sand} />
          {[48, 72, 96, 120, 144, 168, 192].map((x) => (
            <circle key={x} cx={x} cy="239" r="3" fill={C.charcoal} opacity=".55" />
          ))}
          {[100, 140, 180].map((y, i) => (
            <path key={y} d={`M${120 - 14 - i * 14} ${y} q${14 + i * 14} 10 ${28 + i * 28} 0`} stroke={C.sand} strokeWidth="2" fill="none" opacity=".8" />
          ))}
        </>
      )
  }
}

/** The product drawing alone, on a transparent background. */
export function ProductArt({ kind, tone = 'sand', size = '100%' }: { kind: Kind; tone?: Tone; size?: number | string }) {
  const id = useId().replace(/:/g, '')
  const m = TONES[tone]
  const d = mix(m, '#000000', 0.28)
  const l = mix(m, '#FFFFFF', 0.55)
  return (
    <svg viewBox="0 0 240 280" width={size} height={size} aria-hidden="true" focusable="false" style={{ display: 'block' }}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={mix(m, '#FFFFFF', 0.18)} />
          <stop offset="1" stopColor={d} />
        </linearGradient>
        <radialGradient id={`glow${id}`}>
          <stop offset="0" stopColor={C.sand} stopOpacity=".55" />
          <stop offset="1" stopColor={C.sand} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="120" cy="258" rx="82" ry="9" fill="#242A2E" opacity=".14" />
      {shapes(kind, m, d, l, id)}
    </svg>
  )
}

/** A product on a tinted backdrop: the standard card image. `arch` rounds the top into an arch. */
export function ArtCard({ kind, tone, bg = C.sandSoft, ratio = '4 / 5', arch = false, pad = 8, className = '' }: { kind: Kind; tone?: Tone; bg?: string; ratio?: string; arch?: boolean; pad?: number; className?: string }) {
  return (
    <div className={`grid place-items-center overflow-hidden ${className}`} style={{ aspectRatio: ratio, background: bg, borderRadius: arch ? '999px 999px 20px 20px' : 16, padding: `${pad}%` }}>
      <ProductArt kind={kind} tone={tone} />
    </div>
  )
}
