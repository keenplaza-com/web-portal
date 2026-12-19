import { useState } from 'react'
import { Box, Button, Chip, Switch, Tab, Tabs, TextField, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'motion/react'
import { THEME_PRESETS } from '@keenvector/kvcl'
import { ChevronDown, X } from 'lucide-react'
import { C, FONT, RADIUS, SHADOW, SPACE } from './tokens'
import { Badge, Btn, Display, Eyebrow, Lead, Wrap } from './ui'
import { Logo, CONCEPTS } from './Shell'

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Box sx={{ py: { xs: 5, md: 7 }, borderTop: `1px solid ${C.line}` }}>
    <Typography sx={{ fontFamily: FONT.display, fontStretch: '88%', fontWeight: 650, fontSize: 32, mb: 3 }}>{title}</Typography>
    {children}
  </Box>
)

const lum = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(1) }

export function System() {
  const [tab, setTab] = useState(0)
  const [dd, setDd] = useState(false)
  const [modal, setModal] = useState(false)
  const [toast, setToast] = useState(false)
  const swatches: [string, string, string][] = [['Charcoal', C.charcoal, 'Text, dark sections'], ['Teal', C.teal, 'Primary actions, links'], ['Warm sand', C.sand, 'Accent, highlights'], ['Background', C.bg, 'Page'], ['Teal soft', C.tealSoft, 'Tints, selected rows'], ['Sand soft', C.sandSoft, 'Cards, hero fills'], ['Terracotta', C.terracotta, 'Fashion accent'], ['Sage', C.sage, 'Illustration']]
  return (
    <Box sx={{ pt: { xs: 15, md: 20 }, pb: 10 }}>
      <Wrap>
        <Eyebrow>Design system</Eyebrow>
        <Display component="h1" size="lg">Calm, warm and precise.</Display>
        <Lead sx={{ mt: 3 }}>Tokens, components, navigation and motion rules for the KeenPlaza prototype. MUI supplies the components; kvcl supplies the Arcade mark and store-theme presets.</Lead>

        <Block title="Brand">
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ p: 4, bgcolor: '#fff', borderRadius: '24px', border: `1px solid ${C.line}` }}><Logo /></Box>
            <Box sx={{ p: 4, bgcolor: C.charcoal, borderRadius: '24px' }}><Logo light /></Box>
          </Box>
        </Block>

        <Block title="Colour">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
            {swatches.map(([n, hex, use]) => (
              <Box key={n} sx={{ borderRadius: '20px', overflow: 'hidden', border: `1px solid ${C.line}`, bgcolor: '#fff' }}>
                <Box sx={{ height: 90, bgcolor: hex }} />
                <Box sx={{ p: 1.75 }}><b>{n}</b><Box sx={{ fontSize: 13, color: C.muted }}>{hex} · {use}</Box><Box sx={{ fontSize: 12, mt: 0.5, color: C.muted }}>Text on it: {contrast(hex, lum(hex) > 0.4 ? C.charcoal : '#FFFFFF')}:1</Box></Box>
              </Box>
            ))}
          </Box>
        </Block>

        <Block title="Typography">
          <Box sx={{ display: 'grid', gap: 3 }}>
            {[['Display XL', 'Anek Latin 650 narrow · clamp 46 to 104', FONT.display, 'clamp(40px, 6vw, 84px)', -0.03], ['Display L', 'Anek Latin 650 narrow · clamp 34 to 64', FONT.display, 'clamp(32px, 4vw, 56px)', -0.03], ['Heading', 'Anek Latin 650 narrow · 26 to 32', FONT.display, '30px', -0.02], ['Body', 'Anek Latin 400 · 16 to 19 · line 1.6', FONT.body, '18px', 0], ['Label', 'Anek Latin 600 · 13 · caps +14%', FONT.body, '13px', 0.14]].map(([n, spec, f, s, ls]: any) => (
              <Box key={n} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '200px 1fr' }, gap: 1, alignItems: 'baseline' }}>
                <Box><b>{n}</b><Box sx={{ fontSize: 12, color: C.muted }}>{spec}</Box></Box>
                <Box sx={{ fontFamily: f, fontSize: s, letterSpacing: `${ls}em`, textTransform: n === 'Label' ? 'uppercase' : 'none', fontWeight: n === 'Label' ? 600 : 400, lineHeight: 1.1 }}>Buy it. Book it. One cart.</Box>
              </Box>
            ))}
          </Box>
        </Block>

        <Block title="Shape, space and depth">
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'end' }}>
            {Object.entries(RADIUS).map(([k, v]) => <Box key={k} sx={{ textAlign: 'center', fontSize: 13 }}><Box sx={{ width: 84, height: 84, bgcolor: C.tealSoft, borderRadius: `${v === 999 ? 42 : v}px`, mb: 1 }} />{k} {v}</Box>)}
            {Object.entries(SHADOW).map(([k, v]) => <Box key={k} sx={{ textAlign: 'center', fontSize: 13 }}><Box sx={{ width: 84, height: 84, bgcolor: '#fff', borderRadius: '20px', boxShadow: v, mb: 1 }} />{k}</Box>)}
          </Box>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'end', mt: 4 }}>{SPACE.map((s) => <Box key={s} sx={{ textAlign: 'center', fontSize: 11 }}><Box sx={{ width: s, height: s, bgcolor: C.sand, mb: 0.5 }} />{s}</Box>)}</Box>
        </Block>

        <Block title="Components">
          <Box sx={{ display: 'grid', gap: 4 }}>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
              <Btn>Primary</Btn><Btn kind="sand">Accent</Btn><Btn kind="ghost" arrow={false}>Ghost</Btn>
              <Box sx={{ bgcolor: C.charcoal, p: 2, borderRadius: '20px' }}><Btn kind="light">On dark</Btn></Box>
              <Button variant="contained">MUI contained</Button><Button variant="outlined">MUI outlined</Button>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}><Badge tone="ok">Live</Badge><Badge tone="warn">Low stock</Badge><Badge tone="grey">Draft</Badge><Badge tone="teal">Shipped</Badge><Badge tone="sand">Coming soon</Badge><Chip label="MUI chip" /><Chip label="Outlined" variant="outlined" /></Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, gap: 3 }}>
              <TextField label="WhatsApp number" placeholder="98765 43210" helperText="10-digit Indian mobile" />
              <TextField label="Business name" defaultValue="Sharma Home & Kitchen" />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}><Switch defaultChecked inputProps={{ 'aria-label': 'Cash on delivery' }} />Cash on delivery</Box>
            </Box>
            <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="Tabs example"><Tab label="Overview" /><Tab label="Products" /><Tab label="Orders" /></Tabs>
          </Box>
        </Block>

        <Block title="Navigation concepts">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            <Box sx={{ bgcolor: C.sandSoft, borderRadius: '24px', p: 3 }}>
              <Box sx={{ bgcolor: 'rgba(250,249,246,.9)', borderRadius: 99, border: `1px solid ${C.line}`, p: 1, pl: 2, display: 'flex', alignItems: 'center', gap: 1.5, fontSize: 13 }}><b style={{ fontFamily: FONT.display, fontSize: 16 }}>keenplaza</b><span style={{ flex: 1 }} />Platform · Pricing<Box sx={{ bgcolor: C.charcoal, color: '#fff', px: 1.75, py: 0.75, borderRadius: 99 }}>Start</Box></Box>
              <Typography sx={{ mt: 2, fontSize: 14 }}><b>A. Floating pill.</b> Default. Shrinks and gains a shadow on scroll.</Typography>
            </Box>
            <Box sx={{ bgcolor: C.sandSoft, borderRadius: '24px', p: 3 }}>
              <Box sx={{ bgcolor: '#fff', borderRadius: '16px', p: 1.5, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, fontSize: 12 }}>{CONCEPTS.slice(0, 4).map((c) => <Box key={c.to} sx={{ p: 1, borderRadius: '10px', bgcolor: C.tealSoft }}><b>{c.label}</b></Box>)}</Box>
              <Typography sx={{ mt: 2, fontSize: 14 }}><b>B. Mega menu.</b> Dropdown of concepts with a short note under each.</Typography>
            </Box>
            <Box sx={{ bgcolor: C.sandSoft, borderRadius: '24px', p: 3 }}>
              <Box sx={{ bgcolor: C.charcoal, color: '#fff', borderRadius: '16px', p: 2, fontFamily: FONT.display, fontSize: 22, lineHeight: 1.5 }}>Platform<br />Features<br />Pricing</Box>
              <Typography sx={{ mt: 2, fontSize: 14 }}><b>C. Full-screen drawer.</b> Phones only. Large serif links stagger in.</Typography>
            </Box>
          </Box>
        </Block>

        <Block title="Interaction demos">
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'start' }}>
            <Box sx={{ position: 'relative' }}>
              <Btn kind="ghost" arrow={false} onClick={() => setDd(!dd)}>Dropdown <ChevronDown size={16} /></Btn>
              <AnimatePresence>{dd && <motion.div initial={{ opacity: 0, y: -6, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} style={{ position: 'absolute', top: 58, left: 0, width: 220, background: '#fff', borderRadius: 18, boxShadow: SHADOW.float, padding: 8, zIndex: 5 }}>{['Edit', 'Duplicate', 'Archive'].map((x) => <Box key={x} sx={{ p: 1.25, borderRadius: '12px', '&:hover': { bgcolor: C.tealSoft } }}>{x}</Box>)}</motion.div>}</AnimatePresence>
            </Box>
            <Btn onClick={() => setModal(true)} arrow={false}>Open modal</Btn>
            <Btn kind="sand" onClick={() => { setToast(true); setTimeout(() => setToast(false), 2500) }} arrow={false}>Show toast</Btn>
          </Box>
          <AnimatePresence>{modal && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModal(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(36,42,46,.5)', zIndex: 90, display: 'grid', placeItems: 'center', padding: 16 }}><motion.div role="dialog" aria-modal="true" aria-label="Archive product" initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()} style={{ background: '#fff', borderRadius: 28, padding: 32, maxWidth: 420 }}><Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography sx={{ fontFamily: FONT.display, fontSize: 28 }}>Archive product?</Typography><Box component="button" aria-label="Close" onClick={() => setModal(false)} sx={{ border: 0, bgcolor: 'transparent', cursor: 'pointer' }}><X /></Box></Box><Typography sx={{ color: C.muted, my: 2 }}>Customers will no longer see it in your store. You can restore it any time.</Typography><Box sx={{ display: 'flex', gap: 1.5 }}><Btn onClick={() => setModal(false)} arrow={false}>Archive</Btn><Btn kind="ghost" onClick={() => setModal(false)} arrow={false}>Cancel</Btn></Box></motion.div></motion.div>}</AnimatePresence>
          <AnimatePresence>{toast && <motion.div role="status" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: C.charcoal, color: '#fff', padding: '14px 24px', borderRadius: 99, zIndex: 95 }}>Product published to your store</motion.div>}</AnimatePresence>
        </Block>

        <Block title="Motion rules">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            {[['GSAP ScrollTrigger', 'Scroll-linked work: line reveals, image masks, parallax, pinned scenes, horizontal tracks, counters. Runs only when motion is allowed.'], ['Motion for React', 'Interaction: hover and press on buttons and cards, dropdowns, modals, tab pills, drawers. Spring 300 to 420 stiffness, damping 22 to 32.'], ['Restraint', 'Transform and opacity only. 0.7 to 1.2 seconds for reveals, 0.15 to 0.35 for UI. Reduced motion shows the final state, with no pinning.']].map(([t, x]) => <Box key={t} sx={{ p: 3, bgcolor: '#fff', borderRadius: '24px', boxShadow: SHADOW.card }}><b>{t}</b><Typography sx={{ mt: 1, color: C.muted, lineHeight: 1.6, fontSize: 15 }}>{x}</Typography></Box>)}
          </Box>
        </Block>

        <Block title="Store themes (kvcl presets)">
          <Typography sx={{ color: C.muted, mb: 2 }}>The product's own store-theme presets, from kvcl. A merchant picks one; the prototype storefronts use a curated set tuned to this palette.</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>{THEME_PRESETS.map((t) => <Box key={t.id} sx={{ p: 1.5, bgcolor: '#fff', borderRadius: '16px', border: `1px solid ${C.line}`, fontSize: 13 }}><Box sx={{ display: 'flex', mb: 0.5 }}>{[t.primary, t.secondary, t.accent].map((c, n) => <Box key={c} sx={{ width: 22, height: 22, borderRadius: '50%', bgcolor: c, ml: n ? '-5px' : 0, border: '2px solid #fff' }} />)}</Box><b>{t.name}</b></Box>)}</Box>
        </Block>
      </Wrap>
    </Box>
  )
}
