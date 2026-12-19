import { useState, type ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { Bell, Search, ShoppingBag, Package, LayoutDashboard, Warehouse, Users, Tag, Paintbrush, Settings, GripVertical, Check, Plus, CalendarDays } from 'lucide-react'
import { LogoMark } from '@keenvector/kvcl'
import { ArtCard, ProductArt } from './Art'
import { C, FONT, SHADOW } from './tokens'
import { PRODUCTS, ORDERS, RENTALS, MERCHANTS, inr } from './data'
import { Badge, Scaled } from './ui'

/* ------------------------------------------------------------------ storefront mocks */
export type StoreTheme = { primary: string; secondary: string; accent: string; radius: number }
export const THEMES: Record<string, StoreTheme> = {
  general: { primary: C.teal, secondary: C.charcoal, accent: C.sand, radius: 16 },
  fashion: { primary: C.terracotta, secondary: C.charcoal, accent: C.blush, radius: 4 },
  rental: { primary: '#2E6B57', secondary: C.charcoal, accent: C.sand, radius: 22 }
}

const soft = (hex: string) => hex + '22'

export function StoreFront({ variant, w = 1200, theme, name }: { variant: 'general' | 'fashion' | 'rental'; w?: number; theme?: StoreTheme; name?: string }) {
  const t = theme ?? THEMES[variant]
  const m = w < 600
  const meta = MERCHANTS[variant]
  const items = variant === 'rental' ? RENTALS : PRODUCTS.filter((p) => (variant === 'fashion' ? ['Bags', 'Dresses', 'Jackets', 'Footwear'] : ['Home', 'Beauty', 'Bags', 'Watches']).includes(p.cat))
  const cols = m ? 2 : 4
  const serif = variant !== 'general'
  const btn = { bgcolor: t.primary, color: '#fff', px: m ? 2.5 : 3.5, py: m ? 1.2 : 1.6, borderRadius: `${Math.min(t.radius * 3, 999)}px`, fontWeight: 600, fontSize: m ? 13 : 15, display: 'inline-block', transition: 'background-color .4s, border-radius .4s' }
  return (
    <Box sx={{ width: w, bgcolor: variant === 'fashion' ? '#FBF6F1' : C.bg, color: C.charcoal, fontFamily: FONT.body, '& *': { boxSizing: 'border-box' } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: m ? 2 : 6, height: m ? 56 : 76, borderBottom: `1px solid ${C.line}` }}>
        <Typography sx={{ fontFamily: serif ? FONT.display : FONT.body, fontWeight: serif ? 500 : 800, fontSize: m ? 18 : 26, letterSpacing: '-0.02em' }}>{name || meta.name}</Typography>
        {!m && (
          <Box sx={{ display: 'flex', gap: 4, fontSize: 15, fontWeight: 500 }}>
            {(variant === 'rental' ? ['Wedding', 'Sangeet', 'Cocktail', 'How it works'] : variant === 'fashion' ? ['New in', 'Dresses', 'Jackets', 'Journal'] : ['Living', 'Kitchen', 'Beauty', 'Offers']).map((l) => <span key={l}>{l}</span>)}
          </Box>
        )}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Search size={m ? 18 : 22} />
          <ShoppingBag size={m ? 18 : 22} />
        </Box>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: m ? '1fr' : '1.15fr 1fr', gap: m ? 2 : 6, alignItems: 'center', px: m ? 2 : 6, py: m ? 3 : 6, bgcolor: variant === 'fashion' ? '#F5E8DF' : soft(t.accent) }}>
        <Box>
          <Badge tone={variant === 'rental' ? 'ok' : 'sand'}>{variant === 'rental' ? 'Wedding season' : variant === 'fashion' ? 'New season' : 'Free delivery above ₹999'}</Badge>
          <Typography component="div" sx={{ fontFamily: serif ? FONT.display : FONT.body, fontWeight: serif ? 400 : 700, fontSize: m ? 34 : variant === 'general' ? 62 : 76, lineHeight: 1.02, letterSpacing: '-0.03em', my: m ? 1.5 : 2.5 }}>
            {variant === 'rental' ? 'Wear the moment. Return the rest.' : variant === 'fashion' ? 'The Monsoon Edit' : 'Warm light for every room.'}
          </Typography>
          {variant === 'rental' ? (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, bgcolor: '#fff', borderRadius: `${t.radius * 2}px`, p: 1, boxShadow: SHADOW.card, maxWidth: 520 }}>
              {[['Dates', '14 to 17 Jan'], ['Size', 'M · 38'], ['City', 'Mumbai']].map(([k, v]) => (
                <Box key={k} sx={{ flex: 1, minWidth: 90, px: 1.5, py: 0.5 }}>
                  <Box sx={{ fontSize: 11, color: C.muted, fontWeight: 600 }}>{k}</Box>
                  <Box sx={{ fontSize: m ? 13 : 15, fontWeight: 600 }}>{v}</Box>
                </Box>
              ))}
              <Box sx={{ ...btn, alignSelf: 'center' }}>Search</Box>
            </Box>
          ) : (
            <>
              <Typography sx={{ color: C.muted, fontSize: m ? 14 : 18, lineHeight: 1.55, maxWidth: 440, mb: 3 }}>{variant === 'fashion' ? 'Breathable linen, soft tailoring and hand-finished leather from our Jaipur studio.' : 'Brass, clay and linen pieces chosen for small homes, delivered across Pune.'}</Typography>
              <Box sx={btn}>{variant === 'fashion' ? 'Shop the edit' : 'Shop the collection'}</Box>
            </>
          )}
        </Box>
        <Box sx={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
          <Box sx={{ width: m ? '70%' : '80%' }}>
            <ArtCard kind={variant === 'rental' ? 'lehenga' : variant === 'fashion' ? 'dress' : 'lamp'} tone={variant === 'rental' ? 'emerald' : variant === 'fashion' ? 'terracotta' : 'sand'} bg={variant === 'fashion' ? '#EBCFC4' : variant === 'rental' ? '#DDE9E2' : '#fff'} ratio="4 / 5" arch />
          </Box>
          {!m && variant === 'fashion' && (
            <Box sx={{ position: 'absolute', right: '-2%', bottom: '4%', width: '34%', boxShadow: SHADOW.float, borderRadius: '16px' }}>
              <ArtCard kind="blazer" tone="charcoal" bg="#E8E6E1" ratio="1 / 1" />
            </Box>
          )}
        </Box>
      </Box>
      <Box sx={{ px: m ? 2 : 6, py: m ? 3 : 5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', mb: 2.5 }}>
          <Typography sx={{ fontFamily: serif ? FONT.display : FONT.body, fontSize: m ? 20 : 30, fontWeight: serif ? 400 : 700, letterSpacing: '-0.02em' }}>{variant === 'rental' ? 'Rent this week' : 'Best sellers'}</Typography>
          <Box sx={{ fontSize: 14, fontWeight: 600, color: t.primary, transition: 'color .4s' }}>View all</Box>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: m ? 1.5 : 3 }}>
          {items.slice(0, cols).map((p: any) => (
            <Box key={p.name}>
              <Box sx={{ position: 'relative' }}>
                <ArtCard kind={p.kind} tone={p.tone} bg={p.bg} sx={{ borderRadius: `${t.radius}px`, transition: 'border-radius .4s' }} />
                {variant === 'rental' && <Box sx={{ position: 'absolute', top: 10, left: 10 }}><Badge tone="ok">Available 14 Jan</Badge></Box>}
              </Box>
              <Typography sx={{ fontWeight: 600, fontSize: m ? 13 : 16, mt: 1.25 }}>{p.name}</Typography>
              <Typography sx={{ fontSize: m ? 13 : 15, color: C.muted }}>
                {variant === 'rental' ? (
                  <>
                    <b style={{ color: C.charcoal }}>{inr(p.price)}</b> / {p.days} days
                  </>
                ) : (
                  <b style={{ color: C.charcoal }}>{inr(p.price)}</b>
                )}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  )
}

/* ------------------------------------------------------------------ dashboards */
const NAV = [
  ['Overview', LayoutDashboard], ['Products', Package], ['Orders', ShoppingBag], ['Inventory', Warehouse], ['Customers', Users], ['Offers', Tag], ['Store builder', Paintbrush], ['Settings', Settings]
] as const

export function DashFrame({ active, title, action, children }: { active: string; title: string; action?: string; children: ReactNode }) {
  return (
    <Box sx={{ width: 1200, height: 760, display: 'flex', bgcolor: '#F4F2EC', fontFamily: FONT.body, color: C.charcoal, '& *': { boxSizing: 'border-box' } }}>
      <Box sx={{ width: 220, bgcolor: C.charcoal, color: '#fff', p: 2.5, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 3, color: C.sand }}>
          <LogoMark size={26} />
          <Typography sx={{ fontFamily: FONT.display, fontSize: 20, color: '#fff' }}>keenplaza</Typography>
        </Box>
        {NAV.map(([l, I]) => (
          <Box key={l} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1.5, py: 1.15, borderRadius: '12px', fontSize: 14, fontWeight: 500, bgcolor: l === active ? 'rgba(217,166,108,.18)' : 'transparent', color: l === active ? C.sand : 'rgba(255,255,255,.72)' }}>
            <I size={18} />
            {l}
          </Box>
        ))}
        <Box sx={{ mt: 'auto', p: 1.5, borderRadius: '14px', bgcolor: 'rgba(255,255,255,.06)', fontSize: 12, color: 'rgba(255,255,255,.7)', lineHeight: 1.5 }}>
          <b style={{ color: '#fff' }}>Sharma Home & Kitchen</b>
          <br />
          sharmahome.shop.keenplaza.com
        </Box>
      </Box>
      <Box sx={{ flex: 1, p: 3.5, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography sx={{ fontFamily: FONT.display, fontSize: 32, letterSpacing: '-0.02em', flex: 1 }}>{title}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#fff', borderRadius: 99, px: 2, height: 40, width: 220, fontSize: 13, color: C.muted }}><Search size={16} /> Search</Box>
          <Bell size={20} />
          <Box sx={{ width: 36, height: 36, borderRadius: '50%', bgcolor: C.teal, color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 13 }}>SH</Box>
          {action && <Box sx={{ bgcolor: C.charcoal, color: '#fff', borderRadius: 99, px: 2.5, height: 40, display: 'flex', alignItems: 'center', gap: 1, fontSize: 14, fontWeight: 600 }}><Plus size={16} />{action}</Box>}
        </Box>
        {children}
      </Box>
    </Box>
  )
}

const Card = ({ children, sx, className }: { children: ReactNode; sx?: object; className?: string }) => (
  <Box className={className} sx={{ bgcolor: '#fff', borderRadius: '20px', boxShadow: SHADOW.card, p: 2.5, ...sx }}>{children}</Box>
)

export function AreaChart({ data, w = 520, h = 190, color = C.teal }: { data: number[]; w?: number; h?: number; color?: string }) {
  const max = Math.max(...data) * 1.1
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - (v / max) * h])
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h + 4}`} width="100%" role="img" aria-label="Revenue, last 7 days (sample data)">
      <defs>
        <linearGradient id="ac" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity=".28" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((f) => <line key={f} x1="0" x2={w} y1={h * f} y2={h * f} stroke={C.line} />)}
      <path d={`${line} L${w} ${h} L0 ${h} Z`} fill="url(#ac)" />
      <path className="chart-line" d={line} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="6" fill="#fff" stroke={color} strokeWidth="3" />
    </svg>
  )
}

const Kpi = ({ label, value, delta, tone = 'ok' }: { label: string; value: string; delta: string; tone?: 'ok' | 'warn' }) => (
  <Card className="kpi" sx={{ flex: 1 }}>
    <Box sx={{ fontSize: 13, color: C.muted, fontWeight: 500 }}>{label}</Box>
    <Box className="num" sx={{ fontFamily: FONT.display, fontSize: 34, letterSpacing: '-0.02em', my: 0.5 }}>{value}</Box>
    <Badge tone={tone}>{delta}</Badge>
  </Card>
)

export function MerchantDash() {
  return (
    <DashFrame active="Overview" title="Good morning, Priya" action="Add product">
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Kpi label="Revenue today" value="₹86,420" delta="+12% vs yesterday" />
        <Kpi label="Orders" value="148" delta="+9 this hour" />
        <Kpi label="Average order" value="₹584" delta="+3%" />
        <Kpi label="Low stock" value="7 items" delta="Reorder soon" tone="warn" />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 2, flex: 1, minHeight: 0 }}>
        <Card sx={{ display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}><b>Revenue, last 7 days</b><Badge tone="grey">Sample data</Badge></Box>
          <Box sx={{ mt: 'auto' }}><AreaChart data={[42, 51, 47, 63, 58, 74, 86]} /></Box>
        </Card>
        <Card sx={{ overflow: 'hidden' }}>
          <b>Recent orders</b>
          {ORDERS.slice(0, 5).map((o) => (
            <Box key={o.id} className="orow" sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.1, borderBottom: `1px solid ${C.line}`, fontSize: 13 }}>
              <Box sx={{ flex: 1 }}><b>{o.who}</b><Box sx={{ color: C.muted }}>{o.id} · {o.item}</Box></Box>
              <b>{inr(o.amt)}</b>
            </Box>
          ))}
        </Card>
      </Box>
    </DashFrame>
  )
}

export function ProductsDash({ sel = 0 }: { sel?: number }) {
  const p = PRODUCTS[sel]
  return (
    <DashFrame active="Products" title="Products" action="Add product">
      <Box sx={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: 2, flex: 1, minHeight: 0 }}>
        <Card sx={{ p: 0, overflow: 'hidden' }}>
          <Box sx={{ display: 'flex', gap: 1, p: 2, borderBottom: `1px solid ${C.line}` }}>
            {['All 214', 'Live 188', 'Draft 19', 'Low stock 7'].map((f, i) => <Badge key={f} tone={i === 0 ? 'dark' : 'grey'}>{f}</Badge>)}
          </Box>
          {PRODUCTS.map((r, i) => (
            <Box key={r.id} className="prow" sx={{ display: 'grid', gridTemplateColumns: '52px 1fr 100px 70px 90px', gap: 1.5, alignItems: 'center', px: 2, py: 1, borderBottom: `1px solid ${C.line}`, fontSize: 14, bgcolor: i === sel ? C.tealSoft : 'transparent' }}>
              <Box sx={{ width: 44, height: 44 }}><ArtCard kind={r.kind} tone={r.tone} bg={r.bg} ratio="1 / 1" pad={4} sx={{ borderRadius: '10px' }} /></Box>
              <Box><b>{r.name}</b><Box sx={{ color: C.muted, fontSize: 12 }}>{r.id} · {r.cat}</Box></Box>
              <Badge tone={r.status === 'Live' ? 'ok' : r.status === 'Draft' ? 'grey' : 'warn'}>{r.status}</Badge>
              <Box>{r.stock}</Box>
              <b>{inr(r.price)}</b>
            </Box>
          ))}
        </Card>
        <Card className="editor" sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><b>Edit product</b><Badge tone="ok">Saved</Badge></Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Box sx={{ width: 120 }}><ArtCard kind={p.kind} tone={p.tone} bg={p.bg} ratio="1 / 1" /></Box>
            <Box sx={{ flex: 1 }}>
              <Box sx={{ fontSize: 12, color: C.muted }}>Name</Box>
              <Box sx={{ border: `1px solid ${C.line}`, borderRadius: '10px', px: 1.5, py: 1, fontWeight: 600 }}>{p.name}</Box>
              <Box sx={{ fontSize: 12, color: C.muted, mt: 1 }}>Price (incl. GST)</Box>
              <Box sx={{ border: `1px solid ${C.line}`, borderRadius: '10px', px: 1.5, py: 1, fontWeight: 600 }}>{inr(p.price)}</Box>
            </Box>
          </Box>
          <Box sx={{ fontSize: 12, color: C.muted }}>Variants</Box>
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>{['S', 'M', 'L', 'XL'].map((s, i) => <Badge key={s} tone={i < 3 ? 'teal' : 'grey'}>{s}</Badge>)}<Badge tone="sand">Sand</Badge><Badge tone="grey">Charcoal</Badge></Box>
          <Box sx={{ fontSize: 12, color: C.muted }}>Stock by warehouse</Box>
          {[['Pune main', p.stock], ['Mumbai hub', Math.max(0, Math.round(p.stock / 3))]].map(([n, v]) => (
            <Box key={n as string} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, fontSize: 13 }}>
              <Box sx={{ width: 90 }}>{n}</Box>
              <Box sx={{ flex: 1, height: 8, borderRadius: 4, bgcolor: '#EDEAE3' }}><Box className="stockbar" sx={{ height: 8, borderRadius: 4, bgcolor: C.teal, width: `${Math.min(100, (v as number) * 1.4)}%` }} /></Box>
              <b>{v}</b>
            </Box>
          ))}
          <Box sx={{ mt: 'auto', bgcolor: C.teal, color: '#fff', textAlign: 'center', borderRadius: 99, py: 1.25, fontWeight: 600 }}>Publish to store</Box>
        </Card>
      </Box>
    </DashFrame>
  )
}

export function OrdersDash() {
  const cols = ['Paid', 'Packed', 'Shipped', 'Delivered'] as const
  return (
    <DashFrame active="Orders" title="Orders" action="Create order">
      <Box sx={{ display: 'flex', gap: 1 }}>{['All', 'COD', 'UPI', 'Card', 'Returns 3'].map((f, i) => <Badge key={f} tone={i === 0 ? 'dark' : 'grey'}>{f}</Badge>)}</Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2, flex: 1, minHeight: 0 }}>
        {cols.map((c) => (
          <Box key={c} sx={{ bgcolor: '#EBE8E0', borderRadius: '20px', p: 1.5, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 0.5, fontWeight: 600, fontSize: 14 }}>{c}<Badge tone="grey">{ORDERS.filter((o) => o.stage === c).length}</Badge></Box>
            {ORDERS.filter((o) => o.stage === c).map((o) => (
              <Card key={o.id} className="ocard" sx={{ p: 1.75 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.muted }}>{o.id}<span>{o.via}</span></Box>
                <Box sx={{ fontWeight: 600, my: 0.5 }}>{o.who}</Box>
                <Box sx={{ fontSize: 12, color: C.muted, mb: 1 }}>{o.item}</Box>
                <b>{inr(o.amt)}</b>
              </Card>
            ))}
          </Box>
        ))}
      </Box>
    </DashFrame>
  )
}

export const SWATCHES: { name: string; t: StoreTheme }[] = [
  { name: 'Sand & Teal', t: { primary: C.teal, secondary: C.charcoal, accent: C.sand, radius: 16 } },
  { name: 'Terracotta', t: { primary: C.terracotta, secondary: C.charcoal, accent: C.blush, radius: 4 } },
  { name: 'Emerald', t: { primary: '#2E6B57', secondary: C.charcoal, accent: '#DDE9E2', radius: 22 } },
  { name: 'Plum', t: { primary: '#6B3A55', secondary: C.charcoal, accent: '#EADFE4', radius: 10 } },
  { name: 'Midnight', t: { primary: '#2F4A8A', secondary: C.charcoal, accent: '#DCE4F4', radius: 16 } },
  { name: 'Saffron', t: { primary: '#B9701C', secondary: C.charcoal, accent: C.sandSoft, radius: 22 } }
]

export function BuilderDash({ live = true }: { live?: boolean }) {
  const [i, setI] = useState(0)
  const [r, setR] = useState(1)
  const base = SWATCHES[i].t
  const theme = { ...base, radius: [2, 16, 28][r] }
  return (
    <DashFrame active="Store builder" title="Store builder" action="Publish">
      <Box sx={{ display: 'grid', gridTemplateColumns: '210px 1fr 250px', gap: 2, flex: 1, minHeight: 0 }}>
        <Card sx={{ p: 2 }}>
          <b>Sections</b>
          {['Header', 'Hero banner', 'Categories', 'Best sellers', 'Story', 'Footer'].map((s, k) => (
            <Box key={s} sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1, px: 1, py: 1, borderRadius: '10px', fontSize: 13, bgcolor: k === 1 ? C.tealSoft : '#F6F4EE' }}><GripVertical size={14} />{s}</Box>
          ))}
          <Box sx={{ mt: 2, border: `1.5px dashed ${C.line}`, borderRadius: '10px', p: 1, textAlign: 'center', fontSize: 13, color: C.muted }}>+ Add section</Box>
        </Card>
        <Card sx={{ p: 0, overflow: 'hidden', bgcolor: '#EBE8E0' }}>
          <Box sx={{ m: 2, borderRadius: '14px', overflow: 'hidden', boxShadow: SHADOW.card }}><Scaled w={1200} h={760}><StoreFront variant="fashion" w={1200} theme={theme} /></Scaled></Box>
        </Card>
        <Card sx={{ p: 2 }}>
          <b>Theme</b>
          <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1, mt: 1.5 }}>
            {SWATCHES.map((s, k) => (
              <Box key={s.name} component={live ? 'button' : 'div'} onClick={live ? () => setI(k) : undefined} aria-label={`Theme ${s.name}`} aria-pressed={k === i} sx={{ cursor: live ? 'pointer' : 'default', font: 'inherit', textAlign: 'left', border: `2px solid ${k === i ? C.charcoal : C.line}`, bgcolor: '#fff', borderRadius: '12px', p: 1 }}>
                <Box sx={{ display: 'flex', gap: 0.5, mb: 0.75 }}>{[s.t.primary, s.t.accent, s.t.secondary].map((c) => <Box key={c} sx={{ width: 18, height: 18, borderRadius: '50%', bgcolor: c }} />)}</Box>
                <Box sx={{ fontSize: 12, fontWeight: 600 }}>{s.name}</Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ mt: 2, fontSize: 13, fontWeight: 600 }}>Corners</Box>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            {['Sharp', 'Soft', 'Round'].map((c, k) => (
              <Box key={c} component={live ? 'button' : 'div'} onClick={live ? () => setR(k) : undefined} sx={{ flex: 1, font: 'inherit', fontSize: 12, fontWeight: 600, py: 0.75, borderRadius: 99, border: `1.5px solid ${k === r ? C.charcoal : C.line}`, bgcolor: k === r ? C.charcoal : '#fff', color: k === r ? '#fff' : C.charcoal, cursor: live ? 'pointer' : 'default' }}>{c}</Box>
            ))}
          </Box>
          <Box sx={{ mt: 2, fontSize: 13, fontWeight: 600 }}>Fonts</Box>
          <Box sx={{ mt: 1, border: `1px solid ${C.line}`, borderRadius: '10px', px: 1.5, py: 1, fontSize: 13, display: 'flex', justifyContent: 'space-between' }}>Serif headings <Check size={14} /></Box>
        </Card>
      </Box>
    </DashFrame>
  )
}

export { CalendarDays, ProductArt }
