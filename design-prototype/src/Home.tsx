import { useState } from 'react'
import { Box, TextField, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'motion/react'
import { Check, CreditCard, Truck, Wallet, ArrowRight, ShoppingCart, Package, Percent } from 'lucide-react'
import { gsap, ScrollTrigger, useScrollScene } from './gsap'
import { ArtCard } from './Art'
import { BrowserFrame, Btn, Display, Eyebrow, Lead, Scaled, SectionHead, Wrap, Badge } from './ui'
import { OrdersDash, ProductsDash, StoreFront, SWATCHES } from './mocks'
import { FEATURES, RENTALS, STEPS, inr } from './data'
import { C, FONT, SHADOW } from './tokens'

/* ------------------------------------------------------------------ 2. hero */
function Hero() {
  return (
    <Box component="section" sx={{ bgcolor: '#fff', pt: { xs: 14, md: 17 }, pb: { xs: 9, md: 12 } }}>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.15fr .85fr' }, gap: { xs: 6, md: 8 }, alignItems: 'center' }}>
          <Box>
            <Display component="h1" size="xl" sx={{ fontSize: 'clamp(52px, 8vw, 124px)', lineHeight: 0.92 }}>Your store, your brand, one platform.</Display>
            <Lead sx={{ mt: 4 }}>KeenPlaza runs your catalog, stock, pricing, payments, delivery and returns for Indian businesses, so you can spend your time on what you sell.</Lead>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 5 }}>
              <Btn href="#/pricing">Start your store</Btn>
              <Btn href="#/platform" kind="ghost">See the platform</Btn>
            </Box>
            <Box sx={{ mt: 4, color: C.muted, fontSize: 16, maxWidth: 560, lineHeight: 1.55 }}>Prices in rupees with GST and cash on delivery. Payments go to your own Razorpay. Selling the same week.</Box>
          </Box>
          <Box sx={{ borderRadius: '12px', bgcolor: C.bg, aspectRatio: '4 / 4.6', display: 'grid', placeItems: 'center', maxWidth: 500, width: '100%', mx: 'auto' }}>
            <Box sx={{ width: '72%' }}><ArtCard kind="tote" tone="sand" bg="transparent" ratio="1 / 1.1" pad={0} /></Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  )
}

/* ------------------------------------------------------------------ 3. layered storefront mockups */
function Layers() {
  const ref = useScrollScene<HTMLElement>()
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
  const ref = useScrollScene<HTMLElement>()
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
                <Box role="tablist" aria-label="Platform features" sx={{ display: 'grid', gap: 1 }}>
                  {items.map((f, i) => (
                    <Box key={f.id} role="tab" component="button" aria-selected={active === i} onClick={() => setActive(i)} sx={{ textAlign: 'left', font: 'inherit', cursor: 'pointer', border: 0, bgcolor: 'transparent', p: 0, py: 1, opacity: active === i ? 1 : 0.45, transition: 'opacity .3s', color: C.charcoal }}>
                      <Typography sx={{ fontFamily: FONT.display, fontStretch: '88%', fontWeight: 650, fontSize: { xs: 24, md: 30 } }}>{f.title}</Typography>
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
  const ref = useScrollScene<HTMLElement>()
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
                <motion.button key={s.name} className="swatch" aria-pressed={k === i} onClick={() => setI(k)} whileTap={{ scale: 0.97 }} style={{ textAlign: 'left', cursor: 'pointer', font: `600 14px ${FONT.body}`, color: C.charcoal, background: '#fff', borderRadius: 18, padding: 14, border: `2px solid ${k === i ? C.charcoal : C.line}` }}>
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
  const ref = useScrollScene<HTMLElement>()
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
function Orders() {
  const ref = useScrollScene<HTMLElement>()
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: C.charcoal, color: '#fff', borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, py: { xs: 10, md: 16 }, position: 'relative', zIndex: 2 }}>
      <Wrap>
        <SectionHead light eyebrow="Inventory and orders" title="Every order and every unit, in step." text="An order holds stock, a payment updates the order, delivery updates the customer." />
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
  const ref = useScrollScene<HTMLElement>()
  const on = { '& .of-ic': { bgcolor: C.teal, color: '#fff', borderColor: C.teal, transform: 'scale(1.06)' }, '& .of-t': { color: C.charcoal } }
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: C.bg, borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, mt: { xs: -3, md: -6 }, py: { xs: 10, md: 16 }, position: 'relative', zIndex: 3 }}>
      <Wrap>
        <Box className="of-head"><SectionHead center eyebrow="Under the hood" title="One order, every module in step." text="You don't wire anything together. An order holds stock, takes its price from your offers, and delivery updates the timeline your customer sees." /></Box>
        <Box component="ol" className="of-track" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(6, 1fr)' }, gap: { xs: 3, md: 2 } }}>
          <Box component="li" aria-hidden sx={{ position: 'absolute', bgcolor: C.line, borderRadius: 2, top: { xs: 32, md: 31 }, bottom: { xs: 32, md: 'auto' }, left: { xs: 31, md: 'calc(100% / 12)' }, right: { md: 'calc(100% / 12)' }, width: { xs: 3, md: 'auto' }, height: { md: 3 } }}>
            <Box className="of-fill" sx={{ position: 'absolute', inset: 0, borderRadius: 2, bgcolor: C.teal, transformOrigin: { xs: 'top', md: 'left' }, transform: 'none', '@media (prefers-reduced-motion: reduce)': { transform: 'none' } }} />
          </Box>
          {FLOW.map(({ I, title, text }) => (
            <Box component="li" key={title} className="of-node" sx={{ position: 'relative', display: { xs: 'grid', md: 'flex' }, gridTemplateColumns: '64px 1fr', columnGap: 2.25, flexDirection: 'column', alignItems: 'center', textAlign: { xs: 'left', md: 'center' }, '&.is-on': on, '@media (prefers-reduced-motion: reduce)': on }}>
              <Box className="of-ic" sx={{ gridRow: 'span 2', width: 64, height: 64, borderRadius: '20px', display: 'grid', placeItems: 'center', mb: { md: 1.5 }, bgcolor: '#fff', color: C.muted, border: `1px solid ${C.line}`, boxShadow: `0 0 0 8px ${C.bg}`, transition: 'background-color .4s, color .4s, border-color .4s, transform .5s cubic-bezier(.22,1,.36,1)' }}><I size={22} /></Box>
              <Typography className="of-t" sx={{ fontFamily: FONT.display, fontStretch: '88%', fontWeight: 650, fontSize: 20, lineHeight: 1.2, color: C.charcoal, transition: 'color .4s', alignSelf: { xs: 'end', md: 'auto' } }}>{title}</Typography>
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
  const ref = useScrollScene<HTMLElement>()
  return (
    <Box ref={ref} component="section" sx={{ bgcolor: C.sandSoft, borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, position: 'relative', zIndex: 3 }}>
      <Box className="rent-pin" sx={{ minHeight: { md: '100svh' }, display: 'flex', flexDirection: 'column', justifyContent: 'center', py: { xs: 10, md: 6 }, boxSizing: 'border-box' }}>
        <Wrap sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, justifyContent: 'space-between', alignItems: 'end' }}>
            <Box sx={{ maxWidth: 640 }}>
              <Eyebrow>Rental commerce (concept)</Eyebrow>
              <Display size="md">Rent by the day, with dates, sizes and deposits in one cart.</Display>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}><Badge tone="ok">14 to 17 Jan</Badge><Badge tone="grey">Size M</Badge><Badge tone="grey">Mumbai</Badge><Badge tone="sand">Refundable deposit</Badge></Box>
          </Box>
        </Wrap>
        <Box sx={{ overflowX: 'auto', pl: { xs: 2.5, md: 'max(40px, calc((100vw - 1240px) / 2 + 40px))' }, pb: 2, scrollSnapType: { xs: 'x mandatory', md: 'none' } }}>
          <Box className="rent-track" sx={{ display: 'flex', gap: 3, width: 'max-content', pr: 5 }}>
            {RENTALS.map((p) => (
              <motion.div key={p.name} className="rent-card" transition={{ type: 'spring', stiffness: 300, damping: 22 }} style={{ width: 300, scrollSnapAlign: 'start' }}>
                <Box sx={{ bgcolor: '#fff', borderRadius: '28px', p: 1.5, boxShadow: SHADOW.card }}>
                  <Box sx={{ position: 'relative' }}><ArtCard kind={p.kind} tone={p.tone} bg={p.bg} sx={{ borderRadius: '20px' }} /><Box sx={{ position: 'absolute', top: 12, left: 12 }}><Badge tone="ok">Available 14 Jan</Badge></Box><Box sx={{ position: 'absolute', top: 12, right: 12 }}><Badge tone="dark">{p.occasion}</Badge></Box></Box>
                  <Box sx={{ p: 1.5 }}>
                    <Typography sx={{ fontFamily: FONT.display, fontStretch: '88%', fontWeight: 650, fontSize: 22, lineHeight: 1.2 }}>{p.name}</Typography>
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
  const ref = useScrollScene<HTMLElement>()
  return (
    <Box ref={ref} component="section" sx={{ py: { xs: 10, md: 16 }, bgcolor: C.bg, position: 'relative', zIndex: 3 }}>
      <Wrap>
        <SectionHead center eyebrow="Getting started" title="From a phone call to your first order." text="Real people set your store up with you. Most stores are selling in the same week." />
        <Box className="steps" sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 5, md: 4 }, pl: { xs: 5, md: 0 }, pt: { md: 5 } }}>
          <Box sx={{ position: 'absolute', bgcolor: C.line, left: { xs: 15, md: 0 }, top: { xs: 0, md: 14 }, bottom: { xs: 0 }, width: { xs: 2, md: '100%' }, height: { md: 2 } }}>
            <Box className="step-line" sx={{ position: 'absolute', inset: 0, bgcolor: C.teal, transformOrigin: { xs: 'top', md: 'left' }, transform: 'none' }} />
          </Box>
          {STEPS.map((s) => (
            <Box key={s.n} className="step" sx={{ position: 'relative' }}>
              <Box sx={{ position: { xs: 'absolute', md: 'relative' }, left: { xs: -48, md: 0 }, top: { xs: 0 }, width: 32, height: 32, borderRadius: '50%', bgcolor: C.charcoal, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 12, fontWeight: 700, mb: { md: 3 }, mt: { md: -5 }, boxShadow: `0 0 0 6px ${C.bg}` }}>{s.n}</Box>
              <Typography sx={{ fontFamily: FONT.display, fontStretch: '88%', fontWeight: 650, fontSize: 26, lineHeight: 1.15, mb: 1.5 }}>{s.title}</Typography>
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
  const ref = useScrollScene<HTMLElement>()
  return (
    <Box ref={ref} component="section" className="cta-sec" sx={{ bgcolor: C.teal, color: '#fff', borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' }, py: { xs: 10, md: 14 }, overflow: 'hidden', position: 'relative', zIndex: 4 }}>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.2fr 0.8fr' }, gap: 6, alignItems: 'center' }}>
          <Box className="cta-copy">
            <Eyebrow light>Early access is free</Eyebrow>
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
