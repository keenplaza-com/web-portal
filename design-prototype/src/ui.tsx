import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { C, FONT, RADIUS, SHADOW } from './tokens'

export const Wrap = ({ children, sx }: { children: ReactNode; sx?: object }) => (
  <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, md: 5 }, width: '100%', boxSizing: 'border-box', ...sx }}>{children}</Box>
)

export const Eyebrow = ({ children, light }: { children: ReactNode; light?: boolean }) => (
  <Typography sx={{ fontSize: 13, fontWeight: 600, letterSpacing: '.14em', textTransform: 'uppercase', color: light ? C.sand : C.teal, mb: 2 }}>{children}</Typography>
)

export const Display = ({ children, size = 'lg', light, sx, component = 'h2' }: { children: ReactNode; size?: 'xl' | 'lg' | 'md'; light?: boolean; sx?: object; component?: 'h1' | 'h2' | 'h3' }) => {
  const fs = { xl: 'clamp(42px, 5.4vw, 84px)', lg: 'clamp(34px, 4.6vw, 64px)', md: 'clamp(26px, 3vw, 40px)' }[size]
  return (
    <Typography component={component} sx={{ fontFamily: FONT.display, fontWeight: 400, fontSize: fs, lineHeight: 1.04, letterSpacing: '-0.03em', color: light ? '#fff' : C.charcoal, m: 0, ...sx }}>
      {children}
    </Typography>
  )
}

export const Lead = ({ children, light, sx }: { children: ReactNode; light?: boolean; sx?: object }) => (
  <Typography sx={{ fontSize: { xs: 17, md: 19 }, lineHeight: 1.6, color: light ? 'rgba(255,255,255,.78)' : C.muted, maxWidth: 560, ...sx }}>{children}</Typography>
)

/** Headline whose lines slide up out of a mask: GSAP animates every `.rl`. */
export const RevealLines = ({ lines, size = 'xl', light }: { lines: ReactNode[]; size?: 'xl' | 'lg' | 'md'; light?: boolean }) => (
  <Display component="h1" size={size} light={light}>
    {lines.map((l, i) => (
      <Box key={i} component="span" sx={{ display: 'block', overflow: 'hidden', pb: '.08em', mb: '-.08em' }}>
        <Box component="span" className="rl" sx={{ display: 'block' }}>
          {l}
        </Box>
      </Box>
    ))}
  </Display>
)

type BtnProps = { children: ReactNode; href?: string; onClick?: () => void; kind?: 'primary' | 'light' | 'ghost' | 'sand'; arrow?: boolean; small?: boolean }
const BTN = {
  primary: { bg: C.charcoal, hover: C.teal, fg: '#fff', bd: 'transparent' },
  light: { bg: '#fff', hover: C.sandSoft, fg: C.charcoal, bd: 'transparent' },
  sand: { bg: C.sand, hover: '#E4B77F', fg: C.charcoal, bd: 'transparent' },
  ghost: { bg: 'rgba(255,255,255,0)', hover: 'rgba(54,124,120,.1)', fg: C.charcoal, bd: C.charcoal }
}
/** Motion for React button: lift on hover, press on tap, arrow nudges forward. */
export function Btn({ children, href, onClick, kind = 'primary', arrow = true, small }: BtnProps) {
  const t = BTN[kind]
  const Tag: any = href ? motion.a : motion.button
  return (
    <Tag
      href={href}
      onClick={onClick}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
      variants={{ rest: { scale: 1, backgroundColor: t.bg }, hover: { scale: 1.03, backgroundColor: t.hover }, tap: { scale: 0.97 } }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 10, border: `1.5px solid ${t.bd}`, color: t.fg, padding: small ? '10px 18px' : '15px 28px', borderRadius: RADIUS.pill, font: `600 ${small ? 14 : 16}px ${FONT.body}`, cursor: 'pointer', textDecoration: 'none', whiteSpace: 'nowrap' }}
    >
      {children}
      {arrow && (
        <motion.span variants={{ rest: { x: 0 }, hover: { x: 4 } }} style={{ display: 'inline-flex' }}>
          <ArrowRight size={small ? 16 : 18} aria-hidden />
        </motion.span>
      )}
    </Tag>
  )
}

/** Renders children at a fixed design size and scales them to the container's width. */
export function Scaled({ w, h, children, sx }: { w: number; h: number; children: ReactNode; sx?: object }) {
  const ref = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(0.5)
  useEffect(() => {
    const el = ref.current!
    const f = () => setS(el.clientWidth / w || 0.5)
    f()
    const ro = new ResizeObserver(f)
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  return (
    <Box ref={ref} sx={{ width: '100%', height: h * s, position: 'relative', overflow: 'hidden', ...sx }}>
      <Box sx={{ width: w, height: h, transform: `scale(${s})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>{children}</Box>
    </Box>
  )
}

export const BrowserFrame = ({ url, children, sx }: { url: string; children: ReactNode; sx?: object }) => (
  <Box sx={{ bgcolor: '#fff', borderRadius: '18px', overflow: 'hidden', boxShadow: SHADOW.frame, border: `1px solid ${C.line}`, ...sx }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2, height: 40, bgcolor: '#F1EEE7', borderBottom: `1px solid ${C.line}` }}>
      {['#E9A9A0', '#EBCB8B', '#A9C9A4'].map((c) => (
        <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />
      ))}
      <Box sx={{ flex: 1, mx: 2, height: 24, borderRadius: 12, bgcolor: '#fff', color: C.muted, fontSize: 12, display: 'flex', alignItems: 'center', px: 1.5, overflow: 'hidden', whiteSpace: 'nowrap' }}>{url}</Box>
    </Box>
    {children}
  </Box>
)

export const PhoneFrame = ({ children, sx }: { children: ReactNode; sx?: object }) => (
  <Box sx={{ bgcolor: C.charcoal, borderRadius: '44px', p: '10px', boxShadow: SHADOW.frame, ...sx }}>
    <Box sx={{ borderRadius: '34px', overflow: 'hidden', bgcolor: '#fff', position: 'relative' }}>
      <Box sx={{ position: 'absolute', top: 8, left: '50%', width: 84, height: 22, ml: '-42px', bgcolor: C.charcoal, borderRadius: 11, zIndex: 3 }} />
      {children}
    </Box>
  </Box>
)

export const Badge = ({ children, tone = 'teal' }: { children: ReactNode; tone?: 'teal' | 'sand' | 'ok' | 'warn' | 'grey' | 'dark' }) => {
  const m = { teal: [C.tealSoft, C.tealDeep], sand: [C.sandSoft, '#7A4F1B'], ok: ['#DDEFE4', '#1F5A38'], warn: ['#F8E9CC', '#7A4F0B'], grey: ['#EDEAE3', C.charcoal2], dark: [C.charcoal, '#fff'] }[tone]
  return <Box component="span" sx={{ display: 'inline-block', px: 1.25, py: '3px', borderRadius: 99, fontSize: 12, fontWeight: 600, bgcolor: m[0], color: m[1], whiteSpace: 'nowrap' }}>{children}</Box>
}

export const SectionHead = ({ eyebrow, title, text, light, center }: { eyebrow: string; title: ReactNode; text?: ReactNode; light?: boolean; center?: boolean }) => (
  <Box sx={{ textAlign: center ? 'center' : 'left', mb: { xs: 5, md: 8 }, mx: center ? 'auto' : 0, maxWidth: center ? 760 : 'none' }}>
    <Eyebrow light={light}>{eyebrow}</Eyebrow>
    <Display light={light} sx={{ maxWidth: center ? 'none' : 820 }}>{title}</Display>
    {text && <Lead light={light} sx={{ mt: 3, mx: center ? 'auto' : 0 }}>{text}</Lead>}
  </Box>
)
