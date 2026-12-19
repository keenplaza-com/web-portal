import { useState } from 'react'
import { Box, TextField, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'motion/react'
import { Check, CreditCard, Truck, Wallet, ArrowRight, ShoppingCart, Package, Percent } from 'lucide-react'
import { gsap, ScrollTrigger, useScrollScene } from './gsap'
import { ArtCard } from './Art'
import { BrowserFrame, Btn, Display, Eyebrow, Lead, RevealLines, Scaled, SectionHead, Wrap, Badge } from './ui'
import { OrdersDash, ProductsDash, StoreFront, SWATCHES } from './mocks'
import { FEATURES, RENTALS, STEPS, inr } from './data'
import { C, FONT, SHADOW } from './tokens'

/* ------------------------------------------------------------------ 2. hero */
function Chip({ className, sx, children }: { className: string; sx: object; children: React.ReactNode }) {
  return <Box className={className} sx={{ position: 'absolute', bgcolor: '#fff', borderRadius: '16px', boxShadow: SHADOW.float, px: 2, py: 1.5, fontSize: 13, display: 'flex', alignItems: 'center', gap: 1.25, ...sx }}>{children}</Box>
}

function Hero() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.rl', { yPercent: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12, delay: 0.1 })
    gsap.from('.hero-fade', { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, delay: 0.55, ease: 'power3.out' })
    gsap.from('.hero-arch', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut', delay: 0.15 })
    gsap.from('.hero-chip', { opacity: 0, scale: 0.85, y: 20, duration: 0.8, stagger: 0.15, delay: 1.1, ease: 'back.out(1.6)' })
    const st = { trigger: '.hero-sec', start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('.hero-art', { yPercent: -9, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-chip-a', { y: -70, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-chip-b', { y: -120, ease: 'none', scrollTrigger: st })
    gsap.to('.hero-copy', { opacity: 0.15, y: -40, ease: 'none', scrollTrigger: { ...st, start: '40% top' } })
  })
  return (
    <Box ref={ref} component="section" className="hero-sec" sx={{ minHeight: '100svh', display: 'flex', alignItems: 'center', pt: { xs: 14, md: 12 }, pb: { xs: 8, md: 6 }, position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', right: '-12%', top: '8%', width: 720, height: 720, borderRadius: '50%', bgcolor: C.sandSoft, opacity: 0.8 }} />
      <Wrap sx={{ position: 'relative' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, gap: { xs: 6, md: 8 }, alignItems: 'center' }}>
          <Box className="hero-copy">
            <Box className="hero-fade"><Eyebrow>Commerce for Indian businesses</Eyebrow></Box>
            <RevealLines lines={['Your store.', 'Your brand.', <span key="c" style={{ color: C.teal }}>One calm platform.</span>]} />
            <Lead sx={{ mt: 4 }}><span className="hero-fade" style={{ display: 'block' }}>KeenPlaza runs your catalog, stock, pricing, payments, delivery and returns, so you can spend your time on what you sell.</span></Lead>
            <Box className="hero-fade" sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 5 }}>
              <Btn href="#/pricing">Start your store</Btn>
              <Btn href="#/platform" kind="ghost" arrow={false}>See the platform</Btn>
            </Box>
            <Box className="hero-fade" sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mt: 5, color: C.muted, fontSize: 14, fontWeight: 500 }}>
              {['₹, GST and cash on delivery', 'Your Razorpay, your money', 'Selling the same week'].map((t) => <Box key={t} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><Check size={16} color={C.teal} />{t}</Box>)}
            </Box>
          </Box>
          <Box sx={{ position: 'relative', maxWidth: 520, mx: 'auto', width: '100%' }}>
            <Box className="hero-arch" sx={{ overflow: 'hidden', borderRadius: '999px 999px 32px 32px', bgcolor: C.tealSoft, aspectRatio: '4 / 5.1', display: 'grid', placeItems: 'center' }}>
              <Box className="hero-art" sx={{ width: '82%', mt: 6, transform: 'scale(1.12)' }}><ArtCard kind="tote" tone="sand" bg="transparent" ratio="1 / 1.1" pad={0} /></Box>
            </Box>
            <Chip className="hero-chip hero-chip-a" sx={{ left: { xs: -4, md: -56 }, top: '22%' }}>
              <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: '#DDEFE4', display: 'grid', placeItems: 'center' }}><Check size={18} color={C.ok} /></Box>
              <Box><b>Order #1C16</b><Box sx={{ color: C.muted }}>₹4,299 · Paid via UPI</Box></Box>
            </Chip>
            <Chip className="hero-chip hero-chip-b" sx={{ right: { xs: -4, md: -44 }, bottom: '16%' }}>
              <Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: C.sandSoft, display: 'grid', placeItems: 'center' }}><Truck size={18} color="#7A4F1B" /></Box>
              <Box><b>Out for delivery</b><Box sx={{ color: C.muted }}>Pune · arriving today</Box></Box>
            </Chip>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 3. layered storefront mockups */
function Layers() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.layer', { y: 120, opacity: 0, scale: 0.92, duration: 1, stagger: 0.18, ease: 'power3.out', scrollTrigger: { trigger: '.layers-stage', start: 'top 80%' } })
    const st = { trigger: '.layers-sec', start: 'top bottom', end: 'bottom top', scrub: true }
    gsap.to('.layer-l', { y: -50, ease: 'none', scrollTrigger: st })
    gsap.to('.layer-r', { y: -100, ease: 'none', scrollTrigger: st })
    gsap.to('.layer-c', { y: -20, ease: 'none', scrollTrigger: st })
    gsap.from('.layers-head > *', { y: 40, opacity: 0, stagger: 0.12, duration: 0.9, scrollTrigger: { trigger: '.layers-head', start: 'top 85%' } })
  })
  const frame = (v: 'general' | 'fashion' | 'rental', url: string, cls: string, sx: object) => (
    <Box className={`layer ${cls}`} sx={{ position: { md: 'absolute' }, mb: { xs: 4, md: 0 }, ...sx }}>
      <BrowserFrame url={url}><Scaled w={1200} h={820}><StoreFront variant={v} /></Scaled></BrowserFrame>
    </Box>
  )
  return (
    <Box ref={ref} component="section" className="layers-sec" sx={{ bgcolor: C.charcoal, color: '#fff', borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, py: { xs: 10, md: 16 }, overflow: 'hidden', position: 'relative', zIndex: 2 }}>
      <Wrap>
        <Box className="layers-head"><SectionHead light center eyebrow="One platform, every store" title="A storefront as individual as your brand." text="Each business gets its own address, colours and home page. Same engine underneath, so stock, orders and payments always agree." /></Box>
        <Box className="layers-stage" sx={{ position: 'relative', height: { md: 640 } }}>
          {frame('general', 'sharmahome.shop.keenplaza.com', 'layer-l', { left: 0, top: 90, width: '47%', zIndex: 1 })}
          {frame('rental', 'rentique.shop.keenplaza.com', 'layer-r', { right: 0, top: 40, width: '47%', zIndex: 1 })}
          {frame('fashion', 'aarna.shop.keenplaza.com', 'layer-c', { left: '50%', ml: { md: '-29%' }, top: 0, width: { md: '58%' }, zIndex: 2 })}
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 4. pinned feature showcase */
const SHOW = ['store', 'pricing', 'stock', 'pay', 'ship'] as const
function FeatureVisual({ id }: { id: (typeof SHOW)[number] }) {
  const row = (a: string, b: string, bold?: boolean) => <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: `1px solid ${C.line}`, fontWeight: bold ? 700 : 400 }}><span>{a}</span><span>{b}</span></Box>
  if (id === 'store') return <BrowserFrame url="sharmahome.shop.keenplaza.com" sx={{ width: '100%' }}><Scaled w={1200} h={760}><StoreFront variant="general" /></Scaled></BrowserFrame>
  if (id === 'pricing')
    return (
      <Box sx={{ display: 'grid', gap: 2, width: '100%', maxWidth: 460, mx: 'auto' }}>
        <Box sx={{ bgcolor: '#fff', borderRadius: '20px', p: 2.5, boxShadow: SHADOW.card }}>
          <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}><Badge tone="sand">Festive: 15% off Home</Badge><Badge tone="teal">WELCOME200</Badge><Badge tone="ok">Free delivery</Badge></Box>
          {row('Cotton Field Blazer', '₹5,990')}{row('GST 12%', '₹719')}{row('Coupon WELCOME200', '−₹200')}{row('Delivery', 'Free')}{row('Total', '₹6,509', true)}
        </Box>
        <Box sx={{ bgcolor: C.tealSoft, borderRadius: '20px', p: 2.5, fontSize: 14, color: C.tealDeep }}>Offers apply to products or whole categories, and GST is on every bill.</Box>
      </Box>
    )
  if (id === 'stock')
    return (
      <Box sx={{ bgcolor: '#fff', borderRadius: '24px', p: 3, boxShadow: SHADOW.card, width: '100%', maxWidth: 460, mx: 'auto' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}><b>Cotton Field Blazer</b><Badge tone="warn">Low stock</Badge></Box>
        {[['Pune main', 4, 40], ['Mumbai hub', 31, 85], ['Bengaluru', 12, 55]].map(([n, v, w]) => (
          <Box key={n as string} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.25, fontSize: 14 }}>
            <Box sx={{ width: 90 }}>{n}</Box><Box sx={{ flex: 1, height: 10, borderRadius: 5, bgcolor: '#EDEAE3' }}><Box sx={{ height: 10, borderRadius: 5, width: `${w}%`, bgcolor: (v as number) < 5 ? C.terracotta : C.teal }} /></Box><b>{v}</b>
          </Box>
        ))}
        <Box sx={{ mt: 2, p: 1.5, borderRadius: '14px', bgcolor: C.sandSoft, fontSize: 13 }}>Checkout holds expire on their own after 10 minutes. Transfer 12 units from Mumbai to Pune?</Box>
      </Box>
    )
  if (id === 'pay')
    return (
      <Box sx={{ display: 'grid', gap: 2, width: '100%', maxWidth: 460, mx: 'auto' }}>
        {[[Wallet, 'Cash on delivery', 'On for this store'], [CreditCard, 'Online payment', 'Through your own Razorpay account']].map(([I, t, s]: any) => (
          <Box key={t} sx={{ bgcolor: '#fff', borderRadius: '20px', p: 2.5, boxShadow: SHADOW.card, display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ width: 46, height: 46, borderRadius: '14px', bgcolor: C.tealSoft, display: 'grid', placeItems: 'center' }}><I size={22} color={C.tealDeep} /></Box>
            <Box sx={{ flex: 1 }}><b>{t}</b><Box sx={{ color: C.muted, fontSize: 14 }}>{s}</Box></Box>
            <Box sx={{ width: 46, height: 26, borderRadius: 13, bgcolor: C.teal, position: 'relative' }}><Box sx={{ position: 'absolute', right: 3, top: 3, width: 20, height: 20, borderRadius: '50%', bgcolor: '#fff' }} /></Box>
          </Box>
        ))}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>{['UPI', 'Cards', 'Netbanking', 'Wallets'].map((m) => <Badge key={m} tone="grey">{m}</Badge>)}</Box>
      </Box>
    )
  return (
    <Box sx={{ bgcolor: '#fff', borderRadius: '24px', p: 3, boxShadow: SHADOW.card, width: '100%', maxWidth: 460, mx: 'auto' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}><b>Order #1C18</b><Badge tone="teal">Shipped</Badge></Box>
      {['Paid · ₹3,490', 'Confirmed', 'Packed', 'Shipped · your courier · AWB recorded', 'Out for delivery', 'Delivered'].map((s, i) => (
        <Box key={s} sx={{ display: 'flex', gap: 1.5, alignItems: 'center', py: 0.9, opacity: i < 4 ? 1 : 0.45, fontSize: 14 }}>
          <Box sx={{ width: 22, height: 22, borderRadius: '50%', bgcolor: i < 4 ? C.teal : '#DDD9CF', display: 'grid', placeItems: 'center' }}>{i < 4 && <Check size={13} color="#fff" />}</Box>{s}
        </Box>
      ))}
    </Box>
  )
}

function FeatureShowcase() {
  const [active, setActive] = useState(0)
  const ref = useScrollScene<HTMLElement>(({ desktop }) => {
    if (!desktop) return
    const end = '+=320%'
    ScrollTrigger.create({ trigger: '.fs-pin', start: 'top top', end, pin: true, scrub: true, onUpdate: (s) => setActive(Math.min(4, Math.floor(s.progress * 5))) })
    gsap.to('.fs-progress', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.fs-pin', start: 'top top', end, scrub: true } })
  })
  const items = SHOW.map((id) => FEATURES.find((f) => f.id === id)!)
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: C.bg, borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, mt: { xs: -3, md: -6 }, position: 'relative', zIndex: 3 }}>
      <Box className="fs-pin" sx={{ minHeight: { md: '100svh' }, display: 'flex', alignItems: 'center', py: { xs: 10, md: 6 }, boxSizing: 'border-box' }}>
        <Wrap>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
            <Box>
              <Eyebrow>The platform</Eyebrow>
              <Display>Run the whole business from one admin.</Display>
              <Box sx={{ display: 'flex', gap: 3, mt: 5 }}>
                <Box sx={{ display: { xs: 'none', md: 'block' }, width: 3, borderRadius: 2, bgcolor: C.line, position: 'relative', alignSelf: 'stretch' }}>
                  <Box className="fs-progress" sx={{ position: 'absolute', inset: 0, bgcolor: C.teal, borderRadius: 2, transformOrigin: 'top', transform: 'scaleY(0)' }} />
                </Box>
                <Box role="tablist" aria-label="Platform features" sx={{ display: 'grid', gap: 1 }}>
                  {items.map((f, i) => (
                    <Box key={f.id} role="tab" component="button" aria-selected={active === i} onClick={() => setActive(i)} sx={{ textAlign: 'left', font: 'inherit', cursor: 'pointer', border: 0, bgcolor: 'transparent', p: 0, py: 1, opacity: active === i ? 1 : 0.45, transition: 'opacity .3s', color: C.charcoal }}>
                      <Typography sx={{ fontFamily: FONT.display, fontSize: { xs: 24, md: 30 }, letterSpacing: '-0.02em' }}>{f.title}</Typography>
                      <Box sx={{ overflow: 'hidden', maxHeight: active === i ? 90 : 0, transition: 'max-height .4s', color: C.muted, fontSize: 16, lineHeight: 1.55, maxWidth: 440 }}>{f.text}</Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
            <Box sx={{ bgcolor: C.sandSoft, borderRadius: '32px', p: { xs: 2, md: 4 }, minHeight: { md: 520 }, display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                <motion.div key={SHOW[active]} initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }} style={{ width: '100%' }}>
                  <FeatureVisual id={SHOW[active]} />
                </motion.div>
              </AnimatePresence>
            </Box>
          </Box>
        </Wrap>
      </Box>
    </Box>
  )
}

/* ------------------------------------------------------------------ 5. theme showcase */
function Themes() {
  const [i, setI] = useState(1)
  const [r, setR] = useState(1)
  const [name, setName] = useState('')
  const host = (name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24) || 'aarna') + '.shop.keenplaza.com'
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.theme-frame', { clipPath: 'inset(0 0 100% 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '.theme-frame', start: 'top 80%' } })
    gsap.from('.swatch', { y: 30, opacity: 0, stagger: 0.07, duration: 0.7, scrollTrigger: { trigger: '.swatch-row', start: 'top 85%' } })
  })
  const theme = { ...SWATCHES[i].t, radius: [2, 16, 28][r] }
  return (
    <Box ref={ref} component="section" sx={{ py: { xs: 10, md: 16 } }}>
      <Wrap>
        <SectionHead eyebrow="Storefront themes" title="Pick a look. Make it yours in a minute." text="Colours, corner style and sections change live in the preview. Your customers see a brand, not a template." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.34fr 0.66fr' }, gap: { xs: 4, md: 6 }, alignItems: 'start' }}>
          <Box>
            <TextField label="Your store name" placeholder="Aarna Atelier" value={name} onChange={(e) => setName(e.target.value)} fullWidth autoComplete="off" slotProps={{ htmlInput: { maxLength: 28 } }} sx={{ mb: 2.5, '& .MuiOutlinedInput-root': { borderRadius: '16px', bgcolor: '#fff' } }} />
            <Box className="swatch-row" sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1.5 }}>
              {SWATCHES.map((s, k) => (
                <motion.button key={s.name} className="swatch" aria-pressed={k === i} onClick={() => setI(k)} whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} style={{ textAlign: 'left', cursor: 'pointer', font: `600 14px ${FONT.body}`, color: C.charcoal, background: '#fff', borderRadius: 18, padding: 14, border: `2px solid ${k === i ? C.charcoal : C.line}` }}>
                  <Box sx={{ display: 'flex', mb: 1 }}>{[s.t.primary, s.t.accent, s.t.secondary].map((c, n) => <Box key={c} sx={{ width: 26, height: 26, borderRadius: '50%', bgcolor: c, ml: n ? '-6px' : 0, border: '2px solid #fff' }} />)}</Box>
                  {s.name}
                </motion.button>
              ))}
            </Box>
            <Box sx={{ mt: 3, display: 'flex', gap: 1 }} role="group" aria-label="Corner style">
              {['Sharp', 'Soft', 'Round'].map((c, k) => <Box key={c} component="button" onClick={() => setR(k)} aria-pressed={k === r} sx={{ flex: 1, font: 'inherit', fontWeight: 600, fontSize: 14, py: 1.25, borderRadius: 99, cursor: 'pointer', border: `1.5px solid ${k === r ? C.charcoal : C.line}`, bgcolor: k === r ? C.charcoal : '#fff', color: k === r ? '#fff' : C.charcoal }}>{c}</Box>)}
            </Box>
          </Box>
          <Box className="theme-frame"><BrowserFrame url={host}><Scaled w={1200} h={820}><StoreFront variant="fashion" theme={theme} name={name.trim()} /></Scaled></BrowserFrame></Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 6. product management */
function ProductMgmt() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.pm-copy > *', { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, scrollTrigger: { trigger: '.pm-sec', start: 'top 70%' } })
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.pm-dash', start: 'top 70%' } })
    tl.from('.pm-dash', { y: 80, opacity: 0, duration: 0.9, ease: 'power3.out' })
      .from('.prow', { x: -30, opacity: 0, stagger: 0.07, duration: 0.5 }, '-=0.3')
      .from('.editor', { x: 80, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.6')
      .from('.stockbar', { scaleX: 0, transformOrigin: 'left', duration: 0.9, stagger: 0.15, ease: 'power2.out' }, '-=0.3')
  })
  return (
    <Box ref={ref} component="section" className="pm-sec" sx={{ bgcolor: '#F1EEE7', py: { xs: 10, md: 16 } }}>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.7fr 1.3fr' }, gap: { xs: 5, md: 7 }, alignItems: 'center' }}>
          <Box className="pm-copy">
            <Eyebrow>Product management</Eyebrow>
            <Display size="md">A catalog that is a pleasure to keep.</Display>
            <Lead sx={{ mt: 3 }}>Photos, variants, GST prices and stock per warehouse in one editor. Publish when you are ready.</Lead>
            <Box sx={{ mt: 3, display: 'grid', gap: 1.5 }}>{['Variants by size and colour', 'Stock per warehouse, with transfers', 'Draft, Live and Low stock at a glance'].map((t) => <Box key={t} sx={{ display: 'flex', gap: 1.25, alignItems: 'center', fontWeight: 500 }}><Check size={18} color={C.teal} />{t}</Box>)}</Box>
            <Box sx={{ mt: 4 }}><Btn href="#/concepts/products" kind="ghost">Explore the concept</Btn></Box>
          </Box>
          <Box className="pm-dash" sx={{ borderRadius: '24px', overflow: 'hidden', boxShadow: SHADOW.frame }}><Scaled w={1200} h={760}><ProductsDash /></Scaled></Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 7. inventory and orders */
function Counter({ to, label, prefix = '', suffix = '' }: { to: number; label: string; prefix?: string; suffix?: string }) {
  return (
    <Box>
      <Box className="count" data-to={to} data-prefix={prefix} data-suffix={suffix} sx={{ fontFamily: FONT.display, fontSize: { xs: 44, md: 64 }, letterSpacing: '-0.03em', lineHeight: 1 }}>{prefix}{to.toLocaleString('en-IN')}{suffix}</Box>
      <Box sx={{ color: 'rgba(255,255,255,.7)', mt: 1, fontSize: 15 }}>{label}</Box>
    </Box>
  )
}
function Orders() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.utils.toArray<HTMLElement>('.count').forEach((el) => {
      const to = Number(el.dataset.to), o = { v: 0 }
      gsap.to(o, { v: to, duration: 1.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 85%' }, onUpdate: () => (el.textContent = `${el.dataset.prefix}${Math.round(o.v).toLocaleString('en-IN')}${el.dataset.suffix}`) })
    })
    gsap.from('.ocard', { y: 40, opacity: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: '.ord-dash', start: 'top 70%' } })
    gsap.from('.ord-dash', { y: 100, opacity: 0, duration: 1, scrollTrigger: { trigger: '.ord-dash', start: 'top 85%' } })
  })
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: C.charcoal, color: '#fff', borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, py: { xs: 10, md: 16 }, position: 'relative', zIndex: 2 }}>
      <Wrap>
        <SectionHead light eyebrow="Inventory and orders" title="Every order and every unit, in step." text="An order holds stock, a payment updates the order, delivery updates the customer. Sample figures shown." />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 4, mb: { xs: 6, md: 9 } }}>
          <Counter to={148} label="orders today" />
          <Counter to={12480} label="units across 3 warehouses" />
          <Counter to={96} suffix="%" label="shipped within a day" />
        </Box>
        <Box className="ord-dash" sx={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 40px 90px -30px rgba(0,0,0,.6)' }}><Scaled w={1200} h={760}><OrdersDash /></Scaled></Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 7b. order workflow diagram */
const FLOW = [
  { I: ShoppingCart, title: 'Customer orders', text: 'on your storefront' },
  { I: Package, title: 'Stock is held', text: 'the hold expires on its own' },
  { I: Percent, title: 'Priced with GST', text: 'from your offers and coupons' },
  { I: Wallet, title: 'Paid', text: 'cash on delivery or your Razorpay' },
  { I: Truck, title: 'Shipped', text: 'your courier, every step recorded' },
  { I: Check, title: 'Delivered', text: 'returns within 7 days' }
]
function OrderFlow() {
  // The connector fills with scroll (scaleX on desktop, scaleY on phones); each node lights up as the
  // fill reaches it. Reduced motion builds nothing, and the media query below shows the end state.
  const ref = useScrollScene<HTMLElement>(({ desktop }) => {
    const nodes = gsap.utils.toArray<HTMLElement>('.of-node')
    gsap.fromTo('.of-fill', { [desktop ? 'scaleX' : 'scaleY']: 0 }, {
      [desktop ? 'scaleX' : 'scaleY']: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.of-track', start: 'top 75%', end: 'bottom 40%', scrub: 0.4, onUpdate: (s) => nodes.forEach((n, i) => n.classList.toggle('is-on', s.progress >= i / (nodes.length - 1) - 0.02)) }
    })
    gsap.from('.of-head > *', { y: 40, opacity: 0, stagger: 0.12, duration: 0.9, scrollTrigger: { trigger: '.of-head', start: 'top 85%' } })
  })
  const on = { '& .of-ic': { bgcolor: C.teal, color: '#fff', borderColor: C.teal, transform: 'scale(1.06)' }, '& .of-t': { color: C.charcoal } }
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: C.bg, borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, mt: { xs: -3, md: -6 }, py: { xs: 10, md: 16 }, position: 'relative', zIndex: 3 }}>
      <Wrap>
        <Box className="of-head"><SectionHead center eyebrow="Under the hood" title="One order, every module in step." text="You don't wire anything together. An order holds stock, takes its price from your offers, and delivery updates the timeline your customer sees." /></Box>
        <Box component="ol" className="of-track" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(6, 1fr)' }, gap: { xs: 3, md: 2 } }}>
          <Box component="li" aria-hidden sx={{ position: 'absolute', bgcolor: C.line, borderRadius: 2, top: { xs: 32, md: 31 }, bottom: { xs: 32, md: 'auto' }, left: { xs: 31, md: 'calc(100% / 12)' }, right: { md: 'calc(100% / 12)' }, width: { xs: 3, md: 'auto' }, height: { md: 3 } }}>
            <Box className="of-fill" sx={{ position: 'absolute', inset: 0, borderRadius: 2, bgcolor: C.teal, transformOrigin: { xs: 'top', md: 'left' }, transform: { xs: 'scaleY(0)', md: 'scaleX(0)' }, '@media (prefers-reduced-motion: reduce)': { transform: 'none' } }} />
          </Box>
          {FLOW.map(({ I, title, text }) => (
            <Box component="li" key={title} className="of-node" sx={{ position: 'relative', display: { xs: 'grid', md: 'flex' }, gridTemplateColumns: '64px 1fr', columnGap: 2.25, flexDirection: 'column', alignItems: 'center', textAlign: { xs: 'left', md: 'center' }, '&.is-on': on, '@media (prefers-reduced-motion: reduce)': on }}>
              <Box className="of-ic" sx={{ gridRow: 'span 2', width: 64, height: 64, borderRadius: '20px', display: 'grid', placeItems: 'center', mb: { md: 1.5 }, bgcolor: '#fff', color: C.muted, border: `1px solid ${C.line}`, boxShadow: `0 0 0 8px ${C.bg}`, transition: 'background-color .4s, color .4s, border-color .4s, transform .5s cubic-bezier(.22,1,.36,1)' }}><I size={22} /></Box>
              <Typography className="of-t" sx={{ fontFamily: FONT.display, fontSize: 20, lineHeight: 1.2, color: C.muted, transition: 'color .4s', alignSelf: { xs: 'end', md: 'auto' } }}>{title}</Typography>
              <Typography sx={{ color: C.muted, fontSize: 14, lineHeight: 1.45, mt: { md: 0.5 }, maxWidth: { md: '18ch' }, alignSelf: { xs: 'start', md: 'auto' } }}>{text}</Typography>
            </Box>
          ))}
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 8. rental commerce (horizontal) */
function Rental() {
  const ref = useScrollScene<HTMLElement>(({ desktop }) => {
    if (!desktop) return
    const track = document.querySelector<HTMLElement>('.rent-track')!
    const wrap = track.parentElement!
    gsap.set(wrap, { overflowX: 'hidden' })
    const dist = () => Math.max(0, track.scrollWidth - wrap.clientWidth)
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.rent-pin', start: 'top top', end: () => '+=' + dist() * 1.1, pin: true, scrub: true, invalidateOnRefresh: true } })
    gsap.from('.rent-card', { y: 60, opacity: 0, stagger: 0.08, duration: 0.8, scrollTrigger: { trigger: '.rent-pin', start: 'top 70%' } })
  })
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: C.sandSoft, borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, position: 'relative', zIndex: 3 }}>
      <Box className="rent-pin" sx={{ minHeight: { md: '100svh' }, display: 'flex', flexDirection: 'column', justifyContent: 'center', py: { xs: 10, md: 6 }, boxSizing: 'border-box' }}>
        <Wrap sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'space-between', alignItems: 'end' }}>
            <Box sx={{ maxWidth: 640 }}>
              <Eyebrow>Rental commerce · concept</Eyebrow>
              <Display size="md">Rent by the day, with dates, sizes and deposits in one cart.</Display>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}><Badge tone="ok">14 to 17 Jan</Badge><Badge tone="grey">Size M</Badge><Badge tone="grey">Mumbai</Badge><Badge tone="sand">Refundable deposit</Badge></Box>
          </Box>
        </Wrap>
        <Box sx={{ overflowX: 'auto', pl: { xs: 2.5, md: 'max(40px, calc((100vw - 1240px) / 2 + 40px))' }, pb: 2, scrollSnapType: { xs: 'x mandatory', md: 'none' } }}>
          <Box className="rent-track" sx={{ display: 'flex', gap: 3, width: 'max-content', pr: 5 }}>
            {RENTALS.map((p) => (
              <motion.div key={p.name} className="rent-card" whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} style={{ width: 300, scrollSnapAlign: 'start' }}>
                <Box sx={{ bgcolor: '#fff', borderRadius: '28px', p: 1.5, boxShadow: SHADOW.card }}>
                  <Box sx={{ position: 'relative' }}><ArtCard kind={p.kind} tone={p.tone} bg={p.bg} sx={{ borderRadius: '20px' }} /><Box sx={{ position: 'absolute', top: 12, left: 12 }}><Badge tone="ok">Available 14 Jan</Badge></Box><Box sx={{ position: 'absolute', top: 12, right: 12 }}><Badge tone="dark">{p.occasion}</Badge></Box></Box>
                  <Box sx={{ p: 1.5 }}>
                    <Typography sx={{ fontFamily: FONT.display, fontSize: 22, lineHeight: 1.2 }}>{p.name}</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 1 }}><b style={{ fontSize: 20 }}>{inr(p.price)}</b><span style={{ color: C.muted, fontSize: 14 }}>/ {p.days} days</span></Box>
                    <Box sx={{ color: C.muted, fontSize: 13, mt: 0.5 }}>Retail {inr(p.retail)}</Box>
                    <Box sx={{ display: 'flex', gap: 0.75, mt: 1.5 }}>{['S', 'M', 'L'].map((s, i) => <Badge key={s} tone={i === 1 ? 'dark' : 'grey'}>{s}</Badge>)}</Box>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

/* ------------------------------------------------------------------ 9. four-step onboarding */
function Onboarding() {
  const ref = useScrollScene<HTMLElement>(({ desktop }) => {
    gsap.from('.step', { y: 50, opacity: 0, stagger: 0.18, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 75%' } })
    gsap.to('.step-line', { [desktop ? 'scaleX' : 'scaleY']: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 70%', end: 'bottom 60%', scrub: true } })
  })
  return (
    <Box ref={ref} component="section" sx={{ py: { xs: 10, md: 16 }, bgcolor: C.bg, position: 'relative', zIndex: 3 }}>
      <Wrap>
        <SectionHead center eyebrow="Getting started" title="From a phone call to your first order." text="Real people set your store up with you. Most stores are selling in the same week." />
        <Box className="steps" sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 5, md: 4 }, pl: { xs: 5, md: 0 }, pt: { md: 5 } }}>
          <Box sx={{ position: 'absolute', bgcolor: C.line, left: { xs: 15, md: 0 }, top: { xs: 0, md: 14 }, bottom: { xs: 0 }, width: { xs: 2, md: '100%' }, height: { md: 2 } }}>
            <Box className="step-line" sx={{ position: 'absolute', inset: 0, bgcolor: C.teal, transformOrigin: { xs: 'top', md: 'left' }, transform: { xs: 'scaleY(0)', md: 'scaleX(0)' } }} />
          </Box>
          {STEPS.map((s) => (
            <Box key={s.n} className="step" sx={{ position: 'relative' }}>
              <Box sx={{ position: { xs: 'absolute', md: 'relative' }, left: { xs: -48, md: 0 }, top: { xs: 0 }, width: 32, height: 32, borderRadius: '50%', bgcolor: C.charcoal, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, mb: { md: 3 }, mt: { md: -5 }, boxShadow: `0 0 0 6px ${C.bg}` }}>{s.n}</Box>
              <Typography sx={{ fontFamily: FONT.display, fontSize: 26, lineHeight: 1.15, mb: 1.5 }}>{s.title}</Typography>
              <Typography sx={{ color: C.muted, lineHeight: 1.6 }}>{s.text}</Typography>
            </Box>
          ))}
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 10. final CTA */
function FinalCta() {
  const ref = useScrollScene<HTMLElement>(() => {
    gsap.from('.cta-arch', { clipPath: 'inset(100% 0 0 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: '.cta-sec', start: 'top 65%' } })
    gsap.from('.cta-copy > *', { y: 40, opacity: 0, stagger: 0.12, duration: 0.9, scrollTrigger: { trigger: '.cta-sec', start: 'top 65%' } })
    gsap.to('.cta-art', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.cta-sec', start: 'top bottom', end: 'bottom top', scrub: true } })
  })
  return (
    <Box ref={ref} component="section" className="cta-sec" sx={{ bgcolor: C.teal, color: '#fff', borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, py: { xs: 10, md: 14 }, overflow: 'hidden', position: 'relative', zIndex: 4 }}>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' }, gap: 6, alignItems: 'center' }}>
          <Box className="cta-copy">
            <Eyebrow light>Early access · free</Eyebrow>
            <Display size="xl" light sx={{ fontSize: 'clamp(40px, 6vw, 88px)' }}>Open your store this week.</Display>
            <Lead light sx={{ mt: 3 }}>No card, no setup fee. Leave your WhatsApp number and we will call you back within a working day.</Lead>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 5 }}><Btn href="#/pricing" kind="sand">Request a callback</Btn><Btn href="#/features" kind="light" arrow={false}>Explore features</Btn></Box>
          </Box>
          <Box className="cta-arch" sx={{ overflow: 'hidden', borderRadius: '999px 999px 28px 28px', bgcolor: C.tealDeep, maxWidth: 420, mx: 'auto', width: '100%' }}>
            <Box className="cta-art" sx={{ transform: 'scale(1.1)' }}><ArtCard kind="vase" tone="terracotta" bg="transparent" ratio="4 / 5" pad={6} /></Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

export function Home() {
  return (
    <>
      <Hero />
      <Layers />
      <FeatureShowcase />
      <Themes />
      <ProductMgmt />
      <Orders />
      <OrderFlow />
      <Rental />
      <Onboarding />
      <FinalCta />
    </>
  )
}
export { ArrowRight }
