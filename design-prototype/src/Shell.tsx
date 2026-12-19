import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Box, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { LogoMark } from '@keenvector/kvcl'
import { ScrollTrigger, scrollToTop, useSmoothScroll } from './gsap'
import { C, FONT, SHADOW } from './tokens'
import { Btn, Wrap } from './ui'

export const CONCEPTS = [
  { to: '/concepts/merchant', label: 'Merchant dashboard', note: 'Today at a glance' },
  { to: '/concepts/products', label: 'Product management', note: 'Catalog, variants, stock' },
  { to: '/concepts/orders', label: 'Order management', note: 'Pipeline from paid to delivered' },
  { to: '/concepts/store-builder', label: 'Store builder', note: 'Themes, sections, preview' },
  { to: '/storefront/tenant', label: 'Tenant storefront', note: 'A home and kitchen store' },
  { to: '/storefront/fashion', label: 'Fashion storefront', note: 'Editorial and seasonal' },
  { to: '/storefront/rental', label: 'Rental storefront', note: 'Dates, sizes, deposits' }
]
export const PAGES = [
  { to: '/', label: 'Homepage' },
  { to: '/platform', label: 'Platform overview' },
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/use-cases', label: 'Use cases' },
  ...CONCEPTS,
  { to: '/system', label: 'Design system' },
  { to: '/previews', label: 'Responsive previews' }
]
const MAIN = [['/platform', 'Platform'], ['/features', 'Features'], ['/use-cases', 'Use cases'], ['/pricing', 'Pricing']]

export const Logo = ({ light }: { light?: boolean }) => (
  <Box component={Link} to="/" aria-label="KeenPlaza home" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, textDecoration: 'none', color: light ? '#fff' : C.charcoal }}>
    <Box sx={{ width: 34, height: 34, borderRadius: '11px', bgcolor: C.teal, color: C.sand, display: 'grid', placeItems: 'center' }}><LogoMark size={22} /></Box>
    <Typography sx={{ fontFamily: FONT.display, fontSize: 24, letterSpacing: '-0.02em', fontWeight: 500 }}>keenplaza</Typography>
  </Box>
)

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => { setMenu(false); setDrawer(false) }, [loc.pathname])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && (setMenu(false), setDrawer(false))
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  const link = { whiteSpace: 'nowrap', fontSize: 15, fontWeight: 500, color: C.charcoal, textDecoration: 'none', px: 1.5, py: 1, borderRadius: 99, '&:hover': { bgcolor: 'rgba(54,124,120,.1)' } }
  return (
    <Box component="header" sx={{ position: 'fixed', top: { xs: 10, md: 16 }, left: 0, right: 0, zIndex: 50, display: 'flex', justifyContent: 'center', px: 1.5, pointerEvents: 'none' }}>
      <Box component="nav" aria-label="Main" sx={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 1, width: '100%', maxWidth: scrolled ? 1000 : 1100, height: scrolled ? 58 : 66, pl: 2.5, pr: 1.25, borderRadius: 99, bgcolor: 'rgba(250,249,246,.82)', backdropFilter: 'blur(18px) saturate(160%)', border: `1px solid ${C.line}`, boxShadow: scrolled ? SHADOW.card : 'none', transition: 'max-width .45s cubic-bezier(.22,1,.36,1), height .3s, box-shadow .3s' }}>
        <Logo />
        <Box sx={{ flex: 1 }} />
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
          {MAIN.map(([to, l]) => <Box key={to} component={Link} to={to} sx={link}>{l}</Box>)}
          <Box sx={{ position: 'relative' }}>
            <Box component="button" aria-expanded={menu} aria-haspopup="true" onClick={() => setMenu(!menu)} sx={{ ...link, font: 'inherit', fontSize: 15, fontWeight: 500, border: 0, bgcolor: 'transparent', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
              Concepts <ChevronDown size={16} style={{ transform: menu ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
            </Box>
            <AnimatePresence>
              {menu && (
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} style={{ position: 'absolute', top: 'calc(100% + 12px)', right: 0, width: 340, background: '#fff', borderRadius: 22, boxShadow: SHADOW.float, border: `1px solid ${C.line}`, padding: 8 }}>
                  {CONCEPTS.map((c) => (
                    <Box key={c.to} component={Link} to={c.to} sx={{ display: 'block', p: 1.5, borderRadius: '14px', textDecoration: 'none', color: C.charcoal, '&:hover': { bgcolor: C.tealSoft } }}>
                      <Box sx={{ fontWeight: 600, fontSize: 15 }}>{c.label}</Box>
                      <Box sx={{ color: C.muted, fontSize: 13 }}>{c.note}</Box>
                    </Box>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </Box>
          <Box component="a" href="#/" sx={{ ...link, ml: 1 }}>Store login</Box>
          <Btn href="#/pricing" small>Start free</Btn>
        </Box>
        <Box component="button" aria-label="Open menu" onClick={() => setDrawer(true)} sx={{ display: { xs: 'grid', md: 'none' }, placeItems: 'center', width: 44, height: 44, border: 0, borderRadius: '50%', bgcolor: C.charcoal, color: '#fff', cursor: 'pointer' }}><Menu size={20} /></Box>
      </Box>
      <AnimatePresence>
        {drawer && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.25 }} style={{ position: 'fixed', inset: 0, background: C.charcoal, zIndex: 60, padding: 24, overflowY: 'auto', pointerEvents: 'auto' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <Logo light />
              <Box component="button" aria-label="Close menu" onClick={() => setDrawer(false)} sx={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid rgba(255,255,255,.3)', bgcolor: 'transparent', color: '#fff', display: 'grid', placeItems: 'center' }}><X size={20} /></Box>
            </Box>
            {[...MAIN.map(([to, label]) => ({ to, label })), ...CONCEPTS].map((p, i) => (
              <motion.div key={p.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                <Box component={Link} to={p.to} sx={{ display: 'block', py: 1.4, fontFamily: FONT.display, fontSize: i < 4 ? 34 : 22, color: i < 4 ? '#fff' : 'rgba(255,255,255,.7)', textDecoration: 'none', borderBottom: i === 3 ? '1px solid rgba(255,255,255,.15)' : 0, mb: i === 3 ? 2 : 0 }}>{p.label}</Box>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  )
}

function Footer() {
  const col = (title: string, items: { to: string; label: string }[]) => (
    <Box>
      <Box sx={{ fontSize: 13, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: C.sand, mb: 2 }}>{title}</Box>
      {items.map((i) => <Box key={i.to} component={Link} to={i.to} sx={{ display: 'block', color: 'rgba(255,255,255,.78)', textDecoration: 'none', py: 0.6, fontSize: 15, '&:hover': { color: '#fff' } }}>{i.label}</Box>)}
    </Box>
  )
  return (
    <Box component="footer" sx={{ bgcolor: C.charcoal, color: '#fff', pt: { xs: 8, md: 12 }, pb: 4 }}>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: '1.6fr 1fr 1fr 1fr' }, gap: { xs: 5, md: 8 } }}>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Logo light />
            <Typography sx={{ fontFamily: FONT.display, fontSize: 28, lineHeight: 1.2, mt: 3, maxWidth: 320, color: 'rgba(255,255,255,.92)' }}>Buy it. Book it. One cart.</Typography>
            <Typography sx={{ mt: 2, color: 'rgba(255,255,255,.65)', fontSize: 15 }}>Online stores for Indian businesses. ₹, GST and cash on delivery built in.</Typography>
          </Box>
          {col('Platform', [{ to: '/platform', label: 'Overview' }, { to: '/features', label: 'Features' }, { to: '/use-cases', label: 'Use cases' }, { to: '/pricing', label: 'Pricing' }])}
          {col('Concepts', CONCEPTS.slice(0, 4))}
          {col('Storefronts', [...CONCEPTS.slice(4), { to: '/system', label: 'Design system' }])}
        </Box>
        <Box sx={{ mt: 8, pt: 3, borderTop: '1px solid rgba(255,255,255,.14)', display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', fontSize: 13, color: 'rgba(255,255,255,.6)' }}>
          <span>© 2026 KeenPlaza · Design prototype, sample data only</span>
          <span>Not connected to any live service</span>
        </Box>
      </Wrap>
    </Box>
  )
}

export function Shell() {
  const { pathname } = useLocation()
  useSmoothScroll()
  useEffect(() => {
    scrollToTop()
    const t = setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => clearTimeout(t)
  }, [pathname])
  return (
    <>
      <Box component="a" href="#main" sx={{ position: 'absolute', left: -999, '&:focus': { left: 12, top: 12, zIndex: 99, bgcolor: '#fff', p: 1.5, borderRadius: 2 } }}>Skip to content</Box>
      <Nav />
      <Box component="main" id="main"><Outlet /></Box>
      <Footer />
    </>
  )
}
