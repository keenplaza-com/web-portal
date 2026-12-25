import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { m } from 'motion/react'
import { Icon, THEME_PRESETS } from '@keenvector/kvcl'
import type { IconName } from '@keenvector/kvcl'
import { gsap, MQ, ScrollTrigger } from './motion'

// "See your store": drawings of the classic storefront template (tenant-web-portal), re-skinned with
// the same theme presets the admin offers. Example stores and prices are illustrations, labelled so;
// no rating, review or sales figure appears anywhere (CLAUDE.md rule 5).

type Item = { name: string; price: number; mrp?: number }
type Store = { name: string; type: string; preset: string; icon: IconName; tagline: string; cats: string[]; items: Item[] }

const preset = (id: string) => THEME_PRESETS.find((p) => p.id === id) ?? THEME_PRESETS[0]
const rupees = (n: number) => '₹' + n.toLocaleString('en-IN')
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 24) || 'yourstore'
const themeVars = (id: string) => {
  const p = preset(id)
  return { '--st-p': p.primary, '--st-s': p.secondary, '--st-a': p.accent } as CSSProperties
}

const STORY_ITEMS: Item[] = [
  { name: 'Cotton kurta', price: 899, mrp: 1299 },
  { name: 'Linen shirt', price: 1199 },
  { name: 'Block-print dupatta', price: 549, mrp: 699 },
  { name: 'Canvas sneakers', price: 1499, mrp: 1999 }
]

const GALLERY: Store[] = [
  { name: 'Sharma General Store', type: 'Kirana & grocery', preset: 'emerald', icon: 'cart', tagline: 'Daily essentials, delivered', cats: ['Staples', 'Oils', 'Snacks', 'Beverages'],
    items: [{ name: 'Basmati rice 5 kg', price: 649, mrp: 720 }, { name: 'Toor dal 1 kg', price: 169 }, { name: 'Mustard oil 1 L', price: 189, mrp: 210 }, { name: 'Masala chai 250 g', price: 139 }] },
  { name: 'Volt Electronics', type: 'Electronics', preset: 'royal', icon: 'zap', tagline: 'Gadgets with GST bills', cats: ['Audio', 'Wearables', 'Chargers', 'Accessories'],
    items: [{ name: 'Wireless earbuds', price: 1999, mrp: 2999 }, { name: 'Power bank 20000', price: 1499 }, { name: 'Smart watch', price: 2799, mrp: 3499 }, { name: 'USB-C charger', price: 699 }] },
  { name: 'Ghar Kitchenware', type: 'Home & kitchen', preset: 'sunset', icon: 'home', tagline: 'Cook more, clean less', cats: ['Cookware', 'Storage', 'Appliances', 'Serveware'],
    items: [{ name: 'Pressure cooker 5 L', price: 1899, mrp: 2250 }, { name: 'Non-stick tawa', price: 749 }, { name: 'Steel tiffin set', price: 599, mrp: 699 }, { name: 'Mixer jar', price: 899 }] },
  { name: 'Glow Beauty', type: 'Beauty', preset: 'plum', icon: 'heart', tagline: 'Skincare for Indian summers', cats: ['Skin', 'Sun care', 'Lips', 'Hair'],
    items: [{ name: 'Vitamin C serum', price: 549, mrp: 699 }, { name: 'Sunscreen SPF 50', price: 399 }, { name: 'Lip tint', price: 299 }, { name: 'Face wash', price: 249, mrp: 299 }] },
  { name: 'Woodnest Furniture', type: 'Furniture', preset: 'forest', icon: 'layers', tagline: 'Solid wood, made to last', cats: ['Study', 'Living', 'Bedroom', 'Storage'],
    items: [{ name: 'Study table', price: 6499, mrp: 7999 }, { name: 'Bookshelf', price: 4299 }, { name: 'Accent chair', price: 8999, mrp: 10999 }, { name: 'Bedside table', price: 2499 }] }
]

// ---------- the storefront drawings ----------

function Art({ icon, i }: { icon: IconName; i: number }) {
  return (
    <span className="st-art" style={{ '--k': i % 4 } as CSSProperties}>
      <Icon name={icon} size={18} />
    </span>
  )
}

function TopBar({ name }: { name: string }) {
  return (
    <div className="st-top">
      <span className="st-logo">{name.trim().charAt(0).toUpperCase() || 'Y'}</span>
      <b className="st-name">{name || 'Your Store'}</b>
      <span className="st-search"><Icon name="search" size={12} /> Search products</span>
      <span className="st-ic"><Icon name="user" size={13} /></span>
      <span className="st-ic"><Icon name="cart" size={13} /><i>2</i></span>
    </div>
  )
}

function HomeScreen({ store }: { store: Store }) {
  return (
    <div className="st-body">
      <div className="st-hero">
        <div>
          <small>New this week</small>
          <h4>{store.tagline}</h4>
          <span className="st-btn">Shop now</span>
        </div>
        <span className="st-hero-art"><Icon name={store.icon} size={44} /></span>
      </div>
      <div className="st-chips">{store.cats.map((c, i) => <span key={c} className={i === 0 ? 'is-on' : ''}>{c}</span>)}</div>
      <div className="st-grid">
        {store.items.map((it, i) => (
          <div key={it.name} className="st-card">
            <Art icon={store.icon} i={i} />
            <span className="st-card-name">{it.name}</span>
            <span className="st-price">{rupees(it.price)} {it.mrp ? <s>{rupees(it.mrp)}</s> : null}</span>
          </div>
        ))}
      </div>
      <div className="st-trust">
        <span><Icon name="cash" size={12} /> Cash on delivery</span>
        <span><Icon name="shield" size={12} /> Secure online payment</span>
        <span><Icon name="truck" size={12} /> Track every order</span>
      </div>
    </div>
  )
}

function ProductScreen({ store }: { store: Store }) {
  const it = store.items[0]
  return (
    <div className="st-body st-pdp">
      <div className="st-pdp-media">
        <Art icon={store.icon} i={0} />
        <div className="st-thumbs">{[1, 2, 3].map((n) => <Art key={n} icon={store.icon} i={n} />)}</div>
      </div>
      <div className="st-pdp-info">
        <small className="st-crumb">Home / {store.cats[0]}</small>
        <h4>{it.name}</h4>
        <div className="st-pdp-price">
          <b>{rupees(it.price)}</b>
          {it.mrp ? <><s>{rupees(it.mrp)}</s><em>{Math.round((1 - it.price / it.mrp) * 100)}% off</em></> : null}
        </div>
        <small className="st-muted">Inclusive of GST</small>
        <span className="st-label">Size</span>
        <div className="st-variants">{['S', 'M', 'L', 'XL'].map((s, i) => <span key={s} className={i === 1 ? 'is-on' : ''}>{s}</span>)}</div>
        <div className="st-actions"><span className="st-btn">Add to cart</span><span className="st-btn st-btn-ghost">Buy now</span></div>
        <dl className="st-specs">
          <dt>Fabric</dt><dd>100% cotton</dd>
          <dt>Fit</dt><dd>Regular</dd>
          <dt>Care</dt><dd>Machine wash</dd>
        </dl>
      </div>
    </div>
  )
}

function CheckoutScreen({ store }: { store: Store }) {
  const [a, b] = store.items
  const sub = a.price + b.price
  const off = Math.round(sub * 0.1)
  const total = sub - off
  return (
    <div className="st-body st-checkout">
      <div className="st-col">
        <span className="st-label">Deliver to</span>
        <div className="st-box"><Icon name="pin" size={12} /> <span>Flat 12, MG Road, Pune 411001</span></div>
        <span className="st-label">Pay with</span>
        <div className="st-box is-on"><i className="st-radio" /> <span><b>Online</b> · UPI, cards, netbanking (Razorpay)</span></div>
        <div className="st-box"><i className="st-radio" /> <span><b>Cash on delivery</b></span></div>
      </div>
      <div className="st-col st-summary">
        <span className="st-label">Order summary</span>
        {[a, b].map((it, i) => (
          <div key={it.name} className="st-line"><Art icon={store.icon} i={i} /><span>{it.name}</span><b>{rupees(it.price)}</b></div>
        ))}
        <div className="st-row"><span>Subtotal</span><span>{rupees(sub)}</span></div>
        <div className="st-row st-good"><span>Coupon WELCOME10</span><span>−{rupees(off)}</span></div>
        <div className="st-row"><span>Delivery</span><span className="st-good">Free</span></div>
        <div className="st-row st-total"><span>Total <small>incl. GST</small></span><b>{rupees(total)}</b></div>
        <span className="st-btn st-btn-block">Place order</span>
      </div>
    </div>
  )
}

const TRACK = ['Order placed', 'Paid online', 'Confirmed', 'Packed', 'Shipped · your courier', 'Out for delivery', 'Delivered']

function TrackScreen({ store }: { store: Store }) {
  const at = 5
  return (
    <div className="st-body st-track">
      <div className="st-track-head">
        <div><small className="st-muted">Order</small><b>#8F2C41D0</b></div>
        <span className="st-pill">Out for delivery</span>
      </div>
      <div className="st-checkout">
        <ol className="st-timeline st-col">
          {TRACK.map((s, i) => (
            <li key={s} className={i < at ? 'is-done' : i === at ? 'is-now' : ''}>
              <i>{i <= at ? <Icon name="check" size={9} /> : null}</i>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <div className="st-col st-summary">
          <span className="st-label">Shipment</span>
          <div className="st-row"><span>Courier</span><b>Your courier</b></div>
          <div className="st-row"><span>AWB</span><b>4471 2290 8813</b></div>
          <span className="st-label">Items</span>
          {store.items.slice(0, 2).map((it, i) => (
            <div key={it.name} className="st-line"><Art icon={store.icon} i={i} /><span>{it.name}</span><b>{rupees(it.price)}</b></div>
          ))}
          <div className="st-box"><Icon name="undo" size={12} /> <span>Return within 7 days of delivery</span></div>
        </div>
      </div>
    </div>
  )
}

type Screen = 'home' | 'product' | 'checkout' | 'track'

function Screens({ store, screen }: { store: Store; screen: Screen }) {
  if (screen === 'product') return <ProductScreen store={store} />
  if (screen === 'checkout') return <CheckoutScreen store={store} />
  if (screen === 'track') return <TrackScreen store={store} />
  return <HomeScreen store={store} />
}

/** A browser window around one or more stacked screens; fixed aspect ratio, so swapping screens never moves layout. */
function Browser({ store, screens, active = 0 }: { store: Store; screens: Screen[]; active?: number }) {
  return (
    <div className="st-frame" style={themeVars(store.preset)}>
      <div className="st-chrome"><i /><i /><i /><span>{slug(store.name)}.shop.keenplaza.com</span></div>
      <div className="st">
        <TopBar name={store.name} />
        <div className="st-view">
          {screens.map((s, i) => (
            <div key={s} className={'st-screen' + (i === active ? ' is-on' : i < active ? ' is-past' : '')} aria-hidden={i !== active || undefined}>
              <Screens store={store} screen={s} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ---------- 1. pinned storytelling: your store, four chapters ----------

const CHAPTERS: { screen: Screen; eyebrow: string; title: string; text: string }[] = [
  { screen: 'home', eyebrow: 'Your brand', title: 'Your name, your colours, every page', text: 'Pick a theme in the admin and the whole store follows: home page, product pages, cart and checkout. Try it here.' },
  { screen: 'product', eyebrow: 'Your catalog', title: 'Products that explain themselves', text: 'Variants, brands, categories and specifications. Show the MRP and your offer price, GST included.' },
  { screen: 'checkout', eyebrow: 'Checkout', title: 'A checkout built for India', text: 'Cash on delivery or online through your own Razorpay. Coupon codes, free delivery above an amount you set.' },
  { screen: 'track', eyebrow: 'After the sale', title: 'Every order on one timeline', text: 'You record each step; your customer follows the same timeline and can ask for a return within 7 days.' }
]
const SCREENS = CHAPTERS.map((c) => c.screen)
const PICKER = ['indigo', 'emerald', 'royal', 'crimson', 'sunset', 'plum']

function ThemePicker({ name, setName, theme, setTheme }: { name: string; setName: (v: string) => void; theme: string; setTheme: (v: string) => void }) {
  return (
    <div className="ss-picker">
      <label>
        <span>Your store name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={28} placeholder="Your Store" autoComplete="off" />
      </label>
      <div className="ss-swatches" role="radiogroup" aria-label="Store colours">
        {PICKER.map((id) => {
          const p = preset(id)
          return (
            <button key={id} type="button" role="radio" aria-checked={theme === id} aria-label={p.name} onClick={() => setTheme(id)}
              style={{ background: `linear-gradient(135deg, ${p.primary} 50%, ${p.secondary} 50%)` }}>
              {theme === id ? <m.span layoutId="ss-ring" className="ss-ring" transition={{ type: 'spring', stiffness: 500, damping: 34 }} /> : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function StoreStory() {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const [name, setName] = useState('Your Store')
  const [theme, setTheme] = useState('indigo')
  const store: Store = { name, type: 'Fashion', preset: theme, icon: 'tag', tagline: 'Festive edit is here', cats: ['Women', 'Men', 'Footwear', 'Accessories'], items: STORY_ITEMS }

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    mm.add({ desktop: '(min-width: 901px)', motion: '(prefers-reduced-motion: no-preference)' }, (ctx) => {
      const { desktop, motion } = ctx.conditions!
      if (!desktop) return
      // The frame sits in a CSS sticky column (native scroll, no pin-spacer); each chapter crossing the
      // centre line swaps the screen.
      gsap.utils.toArray<HTMLElement>('.ss-chapter').forEach((el, i) =>
        ScrollTrigger.create({ trigger: el, start: 'top center', end: 'bottom center', onToggle: (s) => s.isActive && setActive(i), toggleClass: 'is-active' })
      )
      if (!motion) return
      gsap.fromTo('.ss-rail-fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.ss-chapters', start: 'top center', end: 'bottom center', scrub: true } })
      gsap.fromTo('.ss-stage .st-frame', { scale: 0.92, rotateX: 8 }, { scale: 1, rotateX: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 20%', scrub: true } })
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="mk-section ss-story" id="your-store" ref={root}>
      <div className="mx-auto w-full max-w-[1320px] px-6">
        <div className="mk-head mk-head-center reveal">
          <span className="mk-eyebrow">See your store</span>
          <h2 className="mk-h2">This is what your customers <span className="mk-grad">will shop on</span></h2>
          <p className="mk-sub">The storefront every KeenPlaza business gets, drawn with example products. Type your name, pick your colours, then scroll.</p>
        </div>
        <div className="ss-grid">
          <div className="ss-chapters">
            <div className="ss-rail" aria-hidden="true"><span className="ss-rail-fill" /></div>
            {CHAPTERS.map((c, i) => (
              <article key={c.screen} className={'ss-chapter' + (i === 0 ? ' is-active' : '')}>
                <span className="ss-num">0{i + 1}</span>
                <span className="mk-eyebrow">{c.eyebrow}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                {i === 0 ? <ThemePicker name={name} setName={setName} theme={theme} setTheme={setTheme} /> : null}
                <div className="ss-inline reveal"><Browser store={store} screens={[c.screen]} /></div>
              </article>
            ))}
          </div>
          <div className="ss-stage" aria-label="Storefront preview">
            <Browser store={store} screens={SCREENS} active={active} />
            <div className="ss-dots" aria-hidden="true">{CHAPTERS.map((c, i) => <i key={c.screen} className={i === active ? 'is-on' : ''} />)}</div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---------- 2. horizontal showcase: one platform, every kind of store ----------

export function StoreGallery() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    // Desktop: the section grows by the row's overflow and its content sticks (CSS sticky, so no
    // pin-spacer and no position:fixed swap); vertical scroll then drives the row sideways. Phones
    // and reduced motion keep a native, swipeable scroll-snap row instead.
    mm.add(MQ.desktop, () => {
      const el = root.current!
      const view = el.querySelector<HTMLElement>('.sg-viewport')!
      const track = el.querySelector<HTMLElement>('.sg-track')!
      el.classList.add('is-pinned')
      // offsetWidth ignores transforms, so the distance stays right on refresh mid-scroll.
      const distance = () => Math.max(0, track.offsetWidth - view.clientWidth)
      const size = () => { el.style.height = `${window.innerHeight + distance()}px` }
      size()
      ScrollTrigger.addEventListener('refreshInit', size)
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true }
      })
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', size)
        el.classList.remove('is-pinned')
        el.style.height = ''
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <section className="mk-section sg" aria-labelledby="sg-title" ref={root}>
      <div className="sg-sticky">
      <div className="mx-auto w-full max-w-[1320px] px-6">
        <div className="mk-head reveal">
          <span className="mk-eyebrow">One platform</span>
          <h2 className="mk-h2" id="sg-title">Every kind of store, <span className="mk-grad">in its own colours</span></h2>
          <p className="mk-sub">Example stores on the same template with different themes. Yours gets its own name, catalog and address.</p>
        </div>
      </div>
      <div className="sg-viewport">
      <ul className="sg-track">
        {GALLERY.map((s) => (
          <li key={s.name} className="sg-card">
            <Browser store={s} screens={['home']} />
            <div className="sg-cap"><b>{s.type}</b><span>{preset(s.preset).name} theme · example store</span></div>
          </li>
        ))}
      </ul>
      </div>
      </div>
    </section>
  )
}

// ---------- 3. animated workflow: one order through every module ----------

const FLOW: { icon: IconName; title: string; text: string }[] = [
  { icon: 'cart', title: 'Customer orders', text: 'on your storefront' },
  { icon: 'box', title: 'Stock is held', text: 'the hold expires on its own' },
  { icon: 'percent', title: 'Priced with GST', text: 'from your offers and coupons' },
  { icon: 'wallet', title: 'Paid', text: 'cash on delivery or your Razorpay' },
  { icon: 'truck', title: 'Shipped', text: 'your courier, every step recorded' },
  { icon: 'check', title: 'Delivered', text: 'returns within 7 days' }
]

export function OrderFlow() {
  const root = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    const nodes = () => gsap.utils.toArray<HTMLElement>('.of-node', root.current)
    // The connector fills with scroll; a node lights up once the fill reaches it.
    const build = (axis: 'scaleX' | 'scaleY') => () => {
      const list = nodes()
      gsap.fromTo('.of-fill', { [axis]: 0 }, {
        [axis]: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.of-track', start: 'top 75%', end: 'bottom 45%', scrub: 0.4,
          onUpdate: (s) => list.forEach((n, i) => n.classList.toggle('is-on', s.progress >= i / (list.length - 1) - 0.02))
        }
      })
    }
    mm.add(MQ.desktop, build('scaleX'))
    mm.add(MQ.mobile, build('scaleY'))
    mm.add(MQ.reduced, () => nodes().forEach((n) => n.classList.add('is-on')))
    return () => mm.revert()
  }, [])

  return (
    <section className="mk-section of" ref={root} aria-labelledby="of-title">
      <div className="mx-auto w-full max-w-[1320px] px-6">
        <div className="mk-head mk-head-center reveal">
          <span className="mk-eyebrow">Under the hood</span>
          <h2 className="mk-h2" id="of-title">One order, every module in step</h2>
          <p className="mk-sub">You don't wire anything together. An order holds stock, takes its price from your offers, and delivery updates the timeline your customer sees.</p>
        </div>
        <ol className="of-track">
          <li className="of-line" aria-hidden="true"><span className="of-fill" /></li>
          {FLOW.map((f) => (
            <li key={f.title} className="of-node">
              <span className="of-ic"><Icon name={f.icon} size={20} /></span>
              <b>{f.title}</b>
              <small>{f.text}</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
