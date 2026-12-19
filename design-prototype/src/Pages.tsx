import { useState, type ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'motion/react'
import { Boxes, Check, CreditCard, Globe, Layers, Package, RotateCcw, ShieldCheck, Store, Tag, Truck, Users, Warehouse, CalendarDays, X, ChevronLeft, ChevronRight, LayoutDashboard, ShoppingBag } from 'lucide-react'
import { gsap, useScrollScene } from './gsap'
import { ArtCard } from './Art'
import { Badge, BrowserFrame, Btn, Display, Eyebrow, Lead, PhoneFrame, RevealLines, Scaled, SectionHead, Wrap } from './ui'
import { AreaChart, BuilderDash, MerchantDash, OrdersDash, ProductsDash, StoreFront } from './mocks'
import { FEATURES, MERCHANTS, ORDERS, PRODUCTS, RENTALS, USECASES, inr } from './data'
import { C, FONT, SHADOW } from './tokens'

/* ------------------------------------------------------------------ shared page chrome */
function Page({ children }: { children: ReactNode }) {
  const ref = useScrollScene<HTMLDivElement>(() => {
    gsap.from('.rl', { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.1 })
    gsap.from('.ph-fade', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, delay: 0.4 })
    gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
  })
  return <Box ref={ref}>{children}</Box>
}

function PageHero({ eyebrow, lines, text, bg = C.bg, children }: { eyebrow: string; lines: ReactNode[]; text: string; bg?: string; children?: ReactNode }) {
  return (
    <Box sx={{ bgcolor: bg, pt: { xs: 15, md: 20 }, pb: { xs: 6, md: 10 } }}>
      <Wrap>
        <Box className="ph-fade"><Eyebrow>{eyebrow}</Eyebrow></Box>
        <RevealLines size="lg" lines={lines} />
        <Lead sx={{ mt: 3 }}><span className="ph-fade" style={{ display: 'block' }}>{text}</span></Lead>
        {children && <Box className="ph-fade" sx={{ mt: 4, display: 'flex', gap: 2, flexWrap: 'wrap' }}>{children}</Box>}
      </Wrap>
    </Box>
  )
}

const Note = ({ title, text }: { title: string; text: string }) => (
  <Box className="reveal" sx={{ bgcolor: '#fff', borderRadius: '24px', p: 3, boxShadow: SHADOW.card }}>
    <Typography sx={{ fontFamily: FONT.display, fontSize: 22, mb: 1 }}>{title}</Typography>
    <Typography sx={{ color: C.muted, lineHeight: 1.6, fontSize: 15 }}>{text}</Typography>
  </Box>
)
const Notes = ({ items }: { items: [string, string][] }) => (
  <Wrap sx={{ py: { xs: 6, md: 10 } }}>
    <Eyebrow>Design notes</Eyebrow>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>{items.map(([t, x]) => <Note key={t} title={t} text={x} />)}</Box>
  </Wrap>
)

const Dash = ({ children, h = 760 }: { children: ReactNode; h?: number }) => (
  <Box className="reveal" sx={{ borderRadius: '24px', overflow: 'hidden', boxShadow: SHADOW.frame }}><Scaled w={1200} h={h}>{children}</Scaled></Box>
)

/* ------------------------------------------------------------------ mobile admin concept (390 wide) */
function MobileAdmin({ kind }: { kind: 'overview' | 'orders' | 'products' }) {
  const tabs = [[LayoutDashboard, 'Home', 'overview'], [ShoppingBag, 'Orders', 'orders'], [Package, 'Products', 'products'], [Warehouse, 'Stock', '']] as const
  return (
    <Box sx={{ width: 390, height: 800, bgcolor: '#F4F2EC', fontFamily: FONT.body, color: C.charcoal, display: 'flex', flexDirection: 'column', '& *': { boxSizing: 'border-box' } }}>
      <Box sx={{ pt: 6, px: 2.5, pb: 1.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography sx={{ fontFamily: FONT.display, fontSize: 28 }}>{kind === 'overview' ? 'Today' : kind === 'orders' ? 'Orders' : 'Products'}</Typography>
        <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: C.teal, color: '#fff', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700 }}>SH</Box>
      </Box>
      <Box sx={{ flex: 1, overflow: 'hidden', px: 2.5, display: 'grid', alignContent: 'start', gap: 1.5 }}>
        {kind === 'overview' && (
          <>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
              {[['Revenue', '₹86,420'], ['Orders', '148'], ['Avg order', '₹584'], ['Low stock', '7']].map(([k, v]) => <Box key={k} sx={{ bgcolor: '#fff', borderRadius: '18px', p: 2 }}><Box sx={{ fontSize: 12, color: C.muted }}>{k}</Box><Box sx={{ fontFamily: FONT.display, fontSize: 26 }}>{v}</Box></Box>)}
            </Box>
            <Box sx={{ bgcolor: '#fff', borderRadius: '18px', p: 2 }}><Box sx={{ fontSize: 13, fontWeight: 600, mb: 1 }}>Last 7 days</Box><AreaChart data={[42, 51, 47, 63, 58, 74, 86]} w={300} h={110} /></Box>
          </>
        )}
        {kind === 'overview' && ORDERS.slice(0, 3).map((o) => <Box key={o.id} sx={{ bgcolor: '#fff', borderRadius: '16px', p: 1.75, display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span><b>{o.who}</b><Box sx={{ color: C.muted, fontSize: 12 }}>{o.id}</Box></span><b>{inr(o.amt)}</b></Box>)}
        {kind === 'orders' && (
          <>
            <Box sx={{ display: 'flex', gap: 1 }}>{['All', 'Paid', 'Packed', 'Shipped'].map((f, i) => <Badge key={f} tone={i === 0 ? 'dark' : 'grey'}>{f}</Badge>)}</Box>
            {ORDERS.slice(0, 6).map((o) => <Box key={o.id} sx={{ bgcolor: '#fff', borderRadius: '16px', p: 1.75 }}><Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.muted }}>{o.id}<span>{o.via}</span></Box><Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}><b>{o.who}</b><b>{inr(o.amt)}</b></Box><Box sx={{ mt: 1 }}><Badge tone={o.stage === 'Delivered' ? 'ok' : 'teal'}>{o.stage}</Badge></Box></Box>)}
          </>
        )}
        {kind === 'products' &&
          PRODUCTS.slice(0, 7).map((p) => (
            <Box key={p.id} sx={{ bgcolor: '#fff', borderRadius: '16px', p: 1.25, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 52 }}><ArtCard kind={p.kind} tone={p.tone} bg={p.bg} ratio="1 / 1" pad={4} sx={{ borderRadius: '12px' }} /></Box>
              <Box sx={{ flex: 1, fontSize: 14 }}><b>{p.name}</b><Box sx={{ color: C.muted, fontSize: 12 }}>{p.stock} in stock</Box></Box><b style={{ fontSize: 14 }}>{inr(p.price)}</b>
            </Box>
          ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-around', bgcolor: '#fff', py: 1.5, pb: 3, borderTop: `1px solid ${C.line}` }}>
        {tabs.map(([I, l, k]) => <Box key={l} sx={{ textAlign: 'center', fontSize: 11, color: k === kind ? C.teal : C.muted, fontWeight: 600 }}><I size={22} /><Box>{l}</Box></Box>)}
      </Box>
    </Box>
  )
}
const PhoneCol = ({ kind }: { kind: 'overview' | 'orders' | 'products' }) => (
  <Box className="reveal" sx={{ maxWidth: 300, mx: 'auto', width: '100%' }}><PhoneFrame><Scaled w={390} h={800}><MobileAdmin kind={kind} /></Scaled></PhoneFrame><Typography sx={{ textAlign: 'center', color: C.muted, fontSize: 14, mt: 2 }}>Mobile companion</Typography></Box>
)

/* ------------------------------------------------------------------ 2. platform */
export function Platform() {
  const layers = [
    [Store, 'Storefronts', 'Each merchant gets an address, colours and a home page.'],
    [LayoutDashboard, 'Merchant admin', 'Catalog, orders, stock, offers and staff in one place.'],
    [Boxes, 'Commerce engine', 'Catalog, stock ledger, pricing and GST, orders and returns.'],
    [CreditCard, 'Payments and delivery', 'Your Razorpay account and your own couriers.']
  ] as const
  return (
    <Page>
      <PageHero eyebrow="Platform overview" lines={['One platform.', 'Many stores.']} text="KeenPlaza is a multi-tenant commerce platform: every business runs its own store on a shared, dependable engine." />
      <Wrap sx={{ pb: { xs: 8, md: 14 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
          <Box sx={{ display: 'grid', gap: 2 }}>
            {layers.map(([I, t, x], i) => (
              <motion.div key={t} className="reveal" whileHover={{ x: 8 }} style={{ background: i === 2 ? C.charcoal : '#fff', color: i === 2 ? '#fff' : C.charcoal, borderRadius: 24, padding: 24, boxShadow: SHADOW.card, display: 'flex', gap: 16, alignItems: 'center', marginLeft: i * 12 }}>
                <Box sx={{ width: 52, height: 52, borderRadius: '16px', bgcolor: i === 2 ? 'rgba(217,166,108,.2)' : C.tealSoft, display: 'grid', placeItems: 'center', flex: 'none' }}><I size={24} color={i === 2 ? C.sand : C.tealDeep} /></Box>
                <Box><Typography sx={{ fontFamily: FONT.display, fontSize: 24 }}>{t}</Typography><Typography sx={{ opacity: 0.75, fontSize: 15 }}>{x}</Typography></Box>
              </motion.div>
            ))}
          </Box>
          <Box className="reveal" sx={{ display: 'grid', gap: 2 }}>
            {(['general', 'fashion', 'rental'] as const).map((v) => (
              <Box key={v} sx={{ display: 'flex', gap: 2, alignItems: 'center', bgcolor: C.sandSoft, borderRadius: '24px', p: 1.5 }}>
                <Box sx={{ width: 130, flex: 'none', borderRadius: '14px', overflow: 'hidden' }}><Scaled w={1200} h={640}><StoreFront variant={v} /></Scaled></Box>
                <Box><b>{MERCHANTS[v].name}</b><Box sx={{ color: C.muted, fontSize: 14 }}>{MERCHANTS[v].city} · {MERCHANTS[v].url}</Box></Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Wrap>
      <Box sx={{ bgcolor: C.charcoal, color: '#fff', py: { xs: 8, md: 12 }, borderRadius: { xs: '28px 28px 0 0', md: '48px 48px 0 0' } }}>
        <Wrap>
          <SectionHead light eyebrow="Three kinds of people" title="Built for everyone in the shop." />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            {[[Users, 'Shoppers', 'Browse, pay by UPI, card or cash on delivery, and follow the same order timeline the merchant sees.'], [Store, 'Store teams', 'Staff logins with roles manage products, stock, orders and returns.'], [ShieldCheck, 'KeenPlaza team', 'Onboards new businesses, sets them up with you and keeps the platform running.']].map(([I, t, x]: any) => (
              <Box key={t} className="reveal" sx={{ border: '1px solid rgba(255,255,255,.16)', borderRadius: '24px', p: 3 }}><I size={26} color={C.sand} /><Typography sx={{ fontFamily: FONT.display, fontSize: 26, my: 1.5 }}>{t}</Typography><Typography sx={{ color: 'rgba(255,255,255,.72)', lineHeight: 1.6 }}>{x}</Typography></Box>
            ))}
          </Box>
        </Wrap>
      </Box>
    </Page>
  )
}

/* ------------------------------------------------------------------ 3. features */
const FICON: Record<string, any> = { store: Store, pricing: Tag, stock: Warehouse, pay: CreditCard, ship: Truck, returns: RotateCcw, roles: Users, login: ShieldCheck, services: CalendarDays }
export function Features() {
  return (
    <Page>
      <PageHero eyebrow="Features" lines={['Everything a store needs,', 'nothing it does not.']} text="Every module talks to the others: an order holds stock, prices come from your offers, delivery updates the customer." />
      <Wrap sx={{ pb: { xs: 8, md: 14 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
          {FEATURES.map((f, i) => {
            const I = FICON[f.id]
            return (
              <motion.div key={f.id} className="reveal" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} style={{ background: i === 0 ? C.charcoal : f.soon ? 'transparent' : '#fff', color: i === 0 ? '#fff' : C.charcoal, border: f.soon ? `2px dashed ${C.sand}` : '1px solid ' + C.line, borderRadius: 28, padding: 28, boxShadow: f.soon ? 'none' : SHADOW.card, gridColumn: i === 0 ? 'span 2' : undefined }}>
                <Box sx={{ width: 52, height: 52, borderRadius: '16px', bgcolor: i === 0 ? 'rgba(217,166,108,.2)' : C.tealSoft, display: 'grid', placeItems: 'center', mb: 2.5 }}><I size={24} color={i === 0 ? C.sand : C.tealDeep} /></Box>
                <Typography sx={{ fontFamily: FONT.display, fontSize: 26, mb: 1 }}>{f.title} {f.soon && <Badge tone="sand">Coming soon</Badge>}</Typography>
                <Typography sx={{ opacity: i === 0 ? 0.78 : 1, color: i === 0 ? '#fff' : C.muted, lineHeight: 1.6 }}>{f.text}</Typography>
              </motion.div>
            )
          })}
        </Box>
        <Box className="reveal" sx={{ mt: 6, p: 3, borderRadius: '24px', bgcolor: C.sandSoft, display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
          <b>On the roadmap:</b>{['Your own domain', 'Marketplace listings', 'WhatsApp code login', 'Courier booking from the admin'].map((r) => <Badge key={r} tone="sand">{r}</Badge>)}
        </Box>
      </Wrap>
    </Page>
  )
}

/* ------------------------------------------------------------------ 4. pricing */
function Faq({ q, a }: { q: string; a: string }) {
  const [o, setO] = useState(false)
  return (
    <Box sx={{ borderBottom: `1px solid ${C.line}` }}>
      <Box component="button" aria-expanded={o} onClick={() => setO(!o)} sx={{ width: '100%', textAlign: 'left', font: 'inherit', fontSize: 18, fontWeight: 600, py: 2.5, border: 0, bgcolor: 'transparent', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', color: C.charcoal }}>{q}<motion.span animate={{ rotate: o ? 45 : 0 }} style={{ fontSize: 26, lineHeight: 1, color: C.teal }}>+</motion.span></Box>
      <AnimatePresence initial={false}>{o && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}><Typography sx={{ pb: 2.5, color: C.muted, lineHeight: 1.6, maxWidth: 620 }}>{a}</Typography></motion.div>}</AnimatePresence>
    </Box>
  )
}
export function Pricing() {
  const plans = [
    { n: 'Early access', p: '₹0', per: 'while we are in early access', hot: true, f: ['Your storefront at yourstore.shop.keenplaza.com', 'Cash on delivery and online payments (your Razorpay)', 'Stock across warehouses, with transfers', 'Offers, coupon codes and GST on every bill', 'Staff logins with roles', 'Returns within 7 days, refunds for online orders'], cta: 'Request a callback' },
    { n: 'Growth', p: '₹999', per: '/ month · concept', f: ['Everything in early access', 'Your own domain', 'Priority support on WhatsApp', 'Marketplace listings'], cta: 'Join the waitlist' },
    { n: 'Scale', p: '₹2,999', per: '/ month · concept', f: ['Everything in Growth', 'Services and bookings', 'Courier booking from the admin', 'Dedicated onboarding'], cta: 'Join the waitlist' }
  ]
  return (
    <Page>
      <PageHero eyebrow="Pricing" lines={['Free while we are', 'in early access.']} text="No card, no setup fee. Paid plans are announced before billing launches. The two right-hand plans are concept pricing for design only." />
      <Wrap sx={{ pb: { xs: 8, md: 12 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.3fr 1fr 1fr' }, gap: 3, alignItems: 'stretch' }}>
          {plans.map((p) => (
            <motion.div key={p.n} className="reveal" whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} style={{ background: p.hot ? C.charcoal : '#fff', color: p.hot ? '#fff' : C.charcoal, borderRadius: 32, padding: 32, boxShadow: SHADOW.card, display: 'flex', flexDirection: 'column', border: p.hot ? 0 : `1px solid ${C.line}` }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><Typography sx={{ fontFamily: FONT.display, fontSize: 26 }}>{p.n}</Typography>{p.hot ? <Badge tone="sand">Available now</Badge> : <Badge tone="grey">Concept</Badge>}</Box>
              <Box sx={{ my: 3 }}><Box component="span" sx={{ fontFamily: FONT.display, fontSize: 60, letterSpacing: '-0.03em' }}>{p.p}</Box><Box component="span" sx={{ ml: 1, opacity: 0.7, fontSize: 14 }}>{p.per}</Box></Box>
              <Box sx={{ display: 'grid', gap: 1.5, flex: 1, mb: 4 }}>{p.f.map((f) => <Box key={f} sx={{ display: 'flex', gap: 1.25, fontSize: 15 }}><Check size={18} color={p.hot ? C.sand : C.teal} style={{ flex: 'none', marginTop: 2 }} />{f}</Box>)}</Box>
              <Btn href="#/features" kind={p.hot ? 'sand' : 'ghost'}>{p.cta}</Btn>
            </motion.div>
          ))}
        </Box>
      </Wrap>
      <Wrap sx={{ pb: { xs: 8, md: 14 }, maxWidth: '900px !important' }}>
        <Eyebrow>Questions</Eyebrow>
        <Faq q="Do I need my own Razorpay account?" a="Yes, for online payments. You connect your keys in Settings, then Payments, and money settles straight to you." />
        <Faq q="Can I use my own domain?" a="Not yet. Every store runs at yourstore.shop.keenplaza.com with its own https address. Your own domain is coming soon." />
        <Faq q="What does it cost to start?" a="Nothing during early access. Paid plans are announced before billing launches." />
      </Wrap>
    </Page>
  )
}

/* ------------------------------------------------------------------ 5. use cases */
export function UseCases() {
  const [id, setId] = useState('fashion')
  const u = USECASES.find((x) => x.id === id)!
  return (
    <Page>
      <PageHero eyebrow="Use cases" lines={['Whatever you sell,', 'it fits.']} text="From the corner kirana to a wedding-wear rental house, the same platform adapts to how you work." />
      <Wrap sx={{ pb: { xs: 8, md: 14 } }}>
        <Box role="tablist" aria-label="Use cases" sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 5 }}>
          {USECASES.map((x) => (
            <Box key={x.id} role="tab" component="button" aria-selected={x.id === id} onClick={() => setId(x.id)} sx={{ position: 'relative', font: 'inherit', fontWeight: 600, fontSize: 15, px: 2.5, py: 1.25, borderRadius: 99, border: `1.5px solid ${C.line}`, bgcolor: 'transparent', color: x.id === id ? '#fff' : C.charcoal, cursor: 'pointer' }}>
              {x.id === id && <motion.span layoutId="uc-pill" style={{ position: 'absolute', inset: 0, background: C.charcoal, borderRadius: 99 }} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span style={{ position: 'relative' }}>{x.label}</span>
            </Box>
          ))}
        </Box>
        <AnimatePresence mode="wait">
          <motion.div key={u.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' }, gap: { xs: 4, md: 8 }, alignItems: 'center', bgcolor: u.bg, borderRadius: '40px', p: { xs: 3, md: 7 } }}>
              <Box>
                <Display size="md">{u.head}</Display>
                <Box sx={{ mt: 4, display: 'grid', gap: 1.5 }}>{u.points.map((p) => <Box key={p} sx={{ display: 'flex', gap: 1.5, fontSize: 17, alignItems: 'center' }}><Check size={20} color={C.tealDeep} />{p}</Box>)}</Box>
                {u.soon && <Box sx={{ mt: 3 }}><Badge tone="sand">Rental is a concept: not available yet</Badge></Box>}
              </Box>
              <Box sx={{ maxWidth: 380, mx: 'auto', width: '100%' }}><ArtCard kind={u.kind} tone={u.tone} bg="rgba(255,255,255,.6)" arch ratio="4 / 5" /></Box>
            </Box>
          </motion.div>
        </AnimatePresence>
      </Wrap>
    </Page>
  )
}

/* ------------------------------------------------------------------ 6-9. dashboard concepts */
function ConceptPage({ eyebrow, lines, text, mobile, notes, children }: { eyebrow: string; lines: ReactNode[]; text: string; mobile?: 'overview' | 'orders' | 'products'; notes: [string, string][]; children: ReactNode }) {
  return (
    <Page>
      <PageHero eyebrow={eyebrow} lines={lines} text={text} bg={C.bg}><Badge tone="grey">Sample data</Badge><Badge tone="teal">Desktop</Badge>{mobile && <Badge tone="sand">+ Mobile</Badge>}</PageHero>
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: mobile ? '1fr 300px' : '1fr' }, gap: 4, alignItems: 'start' }}>
          {children}
          {mobile && <PhoneCol kind={mobile} />}
        </Box>
      </Wrap>
      <Notes items={notes} />
    </Page>
  )
}
export const MerchantPage = () => (
  <ConceptPage eyebrow="Merchant dashboard" lines={['Your whole day,', 'at a glance.']} text="Revenue, orders and stock alerts on one calm screen. Everything that needs attention floats to the top." mobile="overview" notes={[['Quiet by default', 'Cards use whitespace and one accent colour; colour appears only when something needs action.'], ['One tap to act', 'Low-stock and new-order cards link straight to the editor or the order.'], ['Same data on the phone', 'The mobile companion keeps the same four numbers and recent orders.']]}>
    <Dash><MerchantDash /></Dash>
  </ConceptPage>
)
export function ProductsPage() {
  const [sel, setSel] = useState(0)
  return (
    <ConceptPage eyebrow="Product management" lines={['A catalog that is', 'a pleasure to keep.']} text="List and editor side by side: change a price, add a variant, move stock and publish without leaving the page." mobile="products" notes={[['List and editor together', 'No page loads between rows. The editor follows the row you select.'], ['Stock where it lives', 'Per-warehouse bars make low stock obvious before it becomes a lost sale.'], ['Safe publishing', 'Draft, Live and Low stock states are always visible as badges.']]}>
      <Box>
        <Box className="reveal" sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }} role="group" aria-label="Select product to edit"><Box sx={{ fontSize: 14, color: C.muted, alignSelf: 'center', mr: 1 }}>Interaction demo: edit</Box>{PRODUCTS.slice(0, 5).map((p, i) => <Box key={p.id} component="button" onClick={() => setSel(i)} aria-pressed={sel === i} sx={{ font: 'inherit', fontSize: 13, fontWeight: 600, px: 1.75, py: 0.75, borderRadius: 99, cursor: 'pointer', border: `1.5px solid ${sel === i ? C.charcoal : C.line}`, bgcolor: sel === i ? C.charcoal : '#fff', color: sel === i ? '#fff' : C.charcoal }}>{p.name}</Box>)}</Box>
        <Dash><ProductsDash sel={sel} /></Dash>
      </Box>
    </ConceptPage>
  )
}
export const OrdersPage = () => (
  <ConceptPage eyebrow="Order management" lines={['From paid to delivered,', 'in one board.']} text="Every order sits in a column that matches its real stage. Customers follow the same timeline." mobile="orders" notes={[['Pipeline, not a spreadsheet', 'Columns show where work is stuck. Counts update as orders move.'], ['Payment at a glance', 'UPI, card and COD show on each card, so packing and follow-up are clear.'], ['Returns inline', 'Return requests within 7 days appear as a filter, not a separate tool.']]}>
    <Dash><OrdersDash /></Dash>
  </ConceptPage>
)
export const BuilderPage = () => (
  <ConceptPage eyebrow="Store builder" lines={['Design your store', 'without a designer.']} text="Pick a theme, set corner style, reorder sections. The preview is the real storefront, so what you see is what shoppers get. Try the swatches." notes={[['Live preview', 'Every control changes the storefront immediately; Publish makes it live.'], ['A closed set of choices', 'Curated themes and fonts keep every store looking good.'], ['Sections you can move', 'Header, hero, categories and best sellers reorder by drag.']]}>
    <Dash><BuilderDash /></Dash>
  </ConceptPage>
)

/* ------------------------------------------------------------------ 10-12. storefront concepts */
function Storefront({ v, notes, demo }: { v: 'general' | 'fashion' | 'rental'; notes: [string, string][]; demo: ReactNode }) {
  const m = MERCHANTS[v]
  return (
    <Page>
      <PageHero eyebrow={v === 'general' ? 'Tenant storefront' : v === 'fashion' ? 'Fashion storefront' : 'Rental clothing storefront'} lines={v === 'general' ? ['A store that feels', 'hand-picked.'] : v === 'fashion' ? ['Editorial first,', 'checkout second.'] : ['Wear the moment,', 'return the rest.']} text={`${m.name}, ${m.city}. A sample merchant on ${m.url}, shown on desktop and mobile.`} />
      <Wrap>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 280px' }, gap: 4, alignItems: 'start' }}>
          <Box className="reveal"><BrowserFrame url={m.url}><Scaled w={1200} h={1200}><StoreFront variant={v} /></Scaled></BrowserFrame></Box>
          <Box className="reveal" sx={{ maxWidth: 280, mx: 'auto', width: '100%' }}><PhoneFrame><Box sx={{ pt: '28px', bgcolor: '#FAF9F6' }}><Scaled w={390} h={816}><StoreFront variant={v} w={390} /></Scaled></Box></PhoneFrame></Box>
        </Box>
      </Wrap>
      <Wrap sx={{ pt: { xs: 8, md: 12 } }}><SectionHead eyebrow="Interaction demo" title="Try it." />{demo}</Wrap>
      <Notes items={notes} />
    </Page>
  )
}

function CartDemo() {
  const [open, setOpen] = useState(false)
  return (
    <Box className="reveal" sx={{ position: 'relative', bgcolor: C.sandSoft, borderRadius: '32px', overflow: 'hidden', minHeight: 440, p: 4 }}>
      <Btn onClick={() => setOpen(true)} arrow={false}>Add to bag</Btn>
      <Typography sx={{ mt: 3, color: C.muted, maxWidth: 380 }}>Adding an item slides a bag drawer in from the right. Free delivery above ₹999 is tracked live.</Typography>
      <Box sx={{ width: 200, mt: 3 }}><ArtCard kind="lamp" tone="sand" bg="#fff" /></Box>
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(36,42,46,.4)' }} />
            <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }} aria-label="Bag" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: 'min(380px, 100%)', background: '#fff', padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography sx={{ fontFamily: FONT.display, fontSize: 26 }}>Your bag</Typography><Box component="button" aria-label="Close bag" onClick={() => setOpen(false)} sx={{ border: 0, bgcolor: 'transparent', cursor: 'pointer' }}><X /></Box></Box>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}><Box sx={{ width: 72 }}><ArtCard kind="lamp" tone="sand" bg={C.sandSoft} ratio="1 / 1" /></Box><Box sx={{ flex: 1 }}><b>Brass Arc Lamp</b><Box sx={{ color: C.muted, fontSize: 14 }}>Qty 1</Box></Box><b>₹6,450</b></Box>
              <Box sx={{ p: 1.5, borderRadius: '14px', bgcolor: '#DDEFE4', fontSize: 14, color: '#1F5A38' }}>You have free delivery.</Box>
              <Box sx={{ mt: 'auto', display: 'grid', gap: 1.5 }}><Box sx={{ display: 'flex', justifyContent: 'space-between' }}><span>Total incl. GST</span><b>₹6,450</b></Box><Btn onClick={() => setOpen(false)} arrow={false}>Checkout (demo)</Btn></Box>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </Box>
  )
}
function QuickViewDemo() {
  const [p, setP] = useState<number | null>(null)
  const items = PRODUCTS.filter((x) => ['Dresses', 'Jackets', 'Bags'].includes(x.cat))
  return (
    <Box className="reveal">
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
        {items.map((x, i) => (
          <motion.button key={x.id} onClick={() => setP(i)} whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} aria-label={`Quick view ${x.name}`} style={{ textAlign: 'left', border: 0, background: 'transparent', cursor: 'pointer', padding: 0, font: `400 16px ${FONT.body}`, color: C.charcoal }}>
            <ArtCard kind={x.kind} tone={x.tone} bg={x.bg} sx={{ borderRadius: '4px' }} /><Box sx={{ mt: 1.5, fontFamily: FONT.display, fontSize: 22 }}>{x.name}</Box><Box sx={{ color: C.muted }}>{inr(x.price)}</Box>
          </motion.button>
        ))}
      </Box>
      <AnimatePresence>
        {p !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setP(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(36,42,46,.55)', zIndex: 80, display: 'grid', placeItems: 'center', padding: 16 }}>
            <motion.div role="dialog" aria-modal="true" aria-label={items[p].name} initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()} style={{ background: '#FBF6F1', borderRadius: 8, maxWidth: 760, width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', overflow: 'hidden' }}>
              <ArtCard kind={items[p].kind} tone={items[p].tone} bg={items[p].bg} ratio="1 / 1" sx={{ borderRadius: 0 }} />
              <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography sx={{ fontFamily: FONT.display, fontSize: 30 }}>{items[p].name}</Typography><Box component="button" aria-label="Close" onClick={() => setP(null)} sx={{ border: 0, bgcolor: 'transparent', cursor: 'pointer' }}><X /></Box></Box>
                <b>{inr(items[p].price)}</b>
                <Box sx={{ display: 'flex', gap: 1 }}>{['XS', 'S', 'M', 'L'].map((s, i) => <Badge key={s} tone={i === 2 ? 'dark' : 'grey'}>{s}</Badge>)}</Box>
                <Box sx={{ mt: 'auto' }}><Btn onClick={() => setP(null)} arrow={false}>Add to bag</Btn></Box>
              </Box>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  )
}
function DateDemo() {
  const [a, setA] = useState<number | null>(14)
  const [b, setB] = useState<number | null>(17)
  const booked = [8, 9, 10, 11, 21, 22, 23]
  const pick = (d: number) => { if (booked.includes(d)) return; if (a === null || b !== null) { setA(d); setB(null) } else if (d < a) setA(d); else if (!booked.some((x) => x > a && x < d)) setB(d) }
  const days = a !== null && b !== null ? b - a + 1 : 0
  const r = RENTALS[0]
  const total = days ? r.price + Math.max(0, days - 3) * 700 : 0
  return (
    <Box className="reveal" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4, bgcolor: '#fff', borderRadius: '32px', p: { xs: 3, md: 5 }, boxShadow: SHADOW.card }}>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}><Typography sx={{ fontFamily: FONT.display, fontSize: 26 }}>January 2027</Typography><Box sx={{ display: 'flex', gap: 1 }}><ChevronLeft /><ChevronRight /></Box></Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.5, textAlign: 'center', fontSize: 13 }}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <Box key={i} sx={{ color: C.muted, py: 0.5 }}>{d}</Box>)}
          {Array.from({ length: 4 }).map((_, i) => <span key={'e' + i} />)}
          {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
            const inR = a !== null && b !== null && d >= a && d <= b, edge = d === a || d === b, bk = booked.includes(d)
            return <Box key={d} component="button" disabled={bk} onClick={() => pick(d)} aria-label={`January ${d}${bk ? ', booked' : ''}`} aria-pressed={inR} sx={{ font: 'inherit', py: 1.1, border: 0, borderRadius: edge ? '12px' : inR ? 0 : '12px', cursor: bk ? 'not-allowed' : 'pointer', bgcolor: edge ? C.tealDeep : inR ? C.tealSoft : 'transparent', color: edge ? '#fff' : bk ? '#B5B1A6' : C.charcoal, textDecoration: bk ? 'line-through' : 'none', '&:hover:not(:disabled)': { bgcolor: edge ? C.tealDeep : C.sandSoft } }}>{d}</Box>
          })}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}><Box sx={{ width: 96 }}><ArtCard kind={r.kind} tone={r.tone} bg={r.bg} ratio="1 / 1" /></Box><Box><b>{r.name}</b><Box sx={{ color: C.muted, fontSize: 14 }}>{inr(r.price)} for 3 days, then ₹700 per extra day</Box></Box></Box>
        <Box sx={{ borderTop: `1px solid ${C.line}`, pt: 2, display: 'grid', gap: 1, fontSize: 15 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><span>Dates</span><b>{days ? `${a} to ${b} Jan · ${days} days` : 'Select two dates'}</b></Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><span>Rent</span><b>{days ? inr(total) : '·'}</b></Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><span>Refundable deposit</span><b>₹3,000</b></Box>
        </Box>
        <Box sx={{ mt: 'auto' }}><Btn onClick={() => undefined} arrow={false}>{days ? `Reserve · ${inr(total + 3000)}` : 'Choose dates'}</Btn></Box>
      </Box>
    </Box>
  )
}

export const TenantPage = () => <Storefront v="general" demo={<CartDemo />} notes={[['Warm and practical', 'Large product images, plain prices in ₹ and a delivery promise in the first screen.'], ['Cart that stays in context', 'The bag opens as a drawer so shoppers never lose their place.'], ['Your colours', 'Primary, accent and corner style come from the store theme.']]} />
export const FashionPage = () => <Storefront v="fashion" demo={<QuickViewDemo />} notes={[['Editorial hero', 'Serif display type, soft colour blocks and overlapping arches give a magazine feel.'], ['Quick view modal', 'Size and add to bag without leaving the collection.'], ['Sharp corners option', 'Fashion brands often choose the Sharp corner style; it is one control in the builder.']]} />
export const RentalPage = () => <Storefront v="rental" demo={<DateDemo />} notes={[['Dates first', 'A search bar with dates, size and city leads the page because availability decides everything.'], ['Retail price for context', 'Showing the retail value helps shoppers see the saving.'], ['Deposit is explicit', 'Refundable deposit appears in the cart summary before checkout.']]} />

export { Globe, Layers }
