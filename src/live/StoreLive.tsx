import { useState } from 'react'
import { Icon } from '@keenvector/kvcl'
import { ArtCard, type Kind, type Tone } from '../Art'
import { useSteps } from './useSteps'

// Home: a small store the visitor can make their own. Until they touch it, it walks through three examples.
type Item = { name: string; kind: Kind; tone: Tone; price: number }
const TRADES: { label: string; head: string; items: Item[] }[] = [
  { label: 'Fashion', head: 'The monsoon edit.', items: [{ name: 'Rust midi dress', kind: 'dress', tone: 'terracotta', price: 1899 }, { name: 'Teal blazer', kind: 'blazer', tone: 'emerald', price: 3499 }, { name: 'Canvas tote', kind: 'tote', tone: 'sand', price: 799 }] },
  { label: 'Home', head: 'Warm light for every room.', items: [{ name: 'Brass table lamp', kind: 'lamp', tone: 'sand', price: 1499 }, { name: 'Clay vase', kind: 'vase', tone: 'terracotta', price: 649 }, { name: 'Jute basket', kind: 'tote', tone: 'cream', price: 549 }] },
  { label: 'Shoes', head: 'Built to walk all day.', items: [{ name: 'Violet court shoe', kind: 'sneaker', tone: 'teal', price: 2299 }, { name: 'Sage runner', kind: 'sneaker', tone: 'emerald', price: 2799 }, { name: 'Steel watch', kind: 'watch', tone: 'charcoal', price: 4999 }] }
]
const COLOURS = [
  { name: 'Rust', accent: '#A8492A', bg: '#F2E1D8' },
  { name: 'Brass', accent: '#8A5A12', bg: '#EFE6D8' },
  { name: 'Indigo', accent: '#2F2A8F', bg: '#E2E3F3' },
  { name: 'Forest', accent: '#23604C', bg: '#DFEBE4' },
  { name: 'Plum', accent: '#6B3A55', bg: '#F0E2E9' }
]
const PRESETS = [{ name: 'Aarna Atelier', trade: 0, colour: 0 }, { name: 'Sharma Home', trade: 1, colour: 1 }, { name: 'Court & Co.', trade: 2, colour: 2 }]
const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24) || 'yourstore'

export function StoreLive() {
  const { ref, step, stop } = useSteps(PRESETS.length, 3800)
  const [own, setOwn] = useState<typeof PRESETS[number] | null>(null)
  const [cart, setCart] = useState<number[]>([])
  const now = own ?? PRESETS[step]
  const change = (n: Partial<typeof now>) => {
    stop()
    setOwn({ ...now, ...n })
  }
  const trade = TRADES[now.trade], colour = COLOURS[now.colour]
  const legend = 'mb-3 p-0 text-[15px] font-semibold text-white'
  return (
    <div ref={ref} className="mt-12 grid items-start gap-8 lg:grid-cols-[300px_1fr] lg:gap-12">
      <div className="grid gap-7">
        <div>
          <label htmlFor="demo-name" className={`block ${legend}`}>Store name</label>
          <input
            id="demo-name"
            value={now.name}
            maxLength={22}
            autoComplete="off"
            onFocus={() => change({})}
            onChange={(e) => change({ name: e.target.value })}
            className="h-12 w-full rounded-lg border border-white/35 bg-white/10 px-4 text-[17px] text-white outline-offset-2"
          />
        </div>
        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className={legend}>What you sell</legend>
          <div className="flex flex-wrap gap-2">
            {TRADES.map((t, i) => (
              <button key={t.label} type="button" aria-pressed={i === now.trade} onClick={() => { change({ trade: i }); setCart([]) }} className={`h-11 rounded-lg border px-4 text-[15px] font-semibold ${i === now.trade ? 'border-white bg-white text-black' : 'border-white/35 bg-transparent text-white hover:border-white'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="m-0 min-w-0 border-0 p-0">
          <legend className={legend}>Your colour</legend>
          <div className="flex gap-2.5">
            {COLOURS.map((c, i) => (
              <button key={c.name} type="button" aria-label={c.name} aria-pressed={i === now.colour} onClick={() => change({ colour: i })} className={`size-11 rounded-full border-2 border-white/40 ${i === now.colour ? 'outline-2 outline-offset-3 outline-white' : ''}`} style={{ background: c.accent }} />
            ))}
          </div>
        </fieldset>
      </div>

      <div className="min-w-0 overflow-hidden rounded-[18px] bg-white text-[#141414]">
        <div className="flex h-10 items-center gap-1.5 border-b border-[#DADDE3] bg-[#F3F4F6] px-3">
          {['#E9A9A0', '#EBCB8B', '#A9C9A4'].map((c) => <i key={c} className="size-2.5 flex-none rounded-full" style={{ background: c }} />)}
          <span className="ml-3 truncate rounded-full bg-white px-3 py-0.5 text-[13px] text-[#5A5F6A]">{slug(now.name)}.shop.keenplaza.com</span>
        </div>
        <div className="flex h-14 items-center justify-between gap-3 px-5">
          <b className="truncate text-[18px]">{now.name.trim() || 'Your store'}</b>
          <span className="flex flex-none items-center gap-2 text-[15px] font-semibold" aria-live="polite">
            <Icon name="cart" size={18} /> {cart.length ? `${cart.length} in cart, ${rupees(cart.reduce((a, b) => a + b, 0))}` : 'Cart is empty'}
          </span>
        </div>
        <div className="px-5 py-6 transition-colors duration-300 motion-reduce:transition-none" style={{ background: colour.bg }}>
          <b className="kp-heading flex min-h-[2.1em] items-center text-[clamp(26px,3vw,38px)] leading-[1.05]">{trade.head}</b>
          <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 sm:gap-4">
            {trade.items.map((p, i) => (
              <li key={p.name} className={`grid content-between rounded-xl bg-white p-3 ${i === 2 ? 'max-sm:hidden' : ''}`}>
                <ArtCard kind={p.kind} tone={p.tone} bg={colour.bg} ratio="1 / 1" className="!rounded-lg" />
                <div className="mt-3">
                  <span className="block truncate text-[15px]">{p.name}</span>
                  <b className="block text-[18px]">{rupees(p.price)}</b>
                  <button
                    type="button"
                    aria-label={`Add ${p.name} to cart`}
                    onClick={() => { change({}); setCart((c) => [...c, p.price].slice(-9)) }}
                    className="mt-2 h-11 w-full rounded-lg border-0 text-[15px] font-semibold text-white transition-[background-color,scale] duration-300 active:scale-[0.97] motion-reduce:transition-none"
                    style={{ background: colour.accent }}
                  >
                    Add to cart
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
