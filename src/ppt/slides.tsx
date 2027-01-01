import { useState } from 'react'
import { SIGNUP_URL } from '../App'
import { Photo } from '../Photo'
import { WHATSAPP_URL } from '../Contact'
import { ORDER_STEPS, PLAN } from '../content'
import { Connect, StoreApp } from './connect'
import { TRADES, type Trade } from './data'
import { CodRules, Money } from './money'
import { PhotoEdit } from './photo'
import { OrderStory, ShopStreet, TradeStreet } from './scenes'
import type { Slide } from './Deck'
import { AgentDemo, CoverForm, Everything, inr, Pick, Sample, type Tile } from './demos'

// KeenPlaza's /ppt slides. Claims follow kb/14-market-positioning.md; scripts/check-site.mjs reads every
// slide, since the build writes them all into /ppt. How replies are set up stays out of the deck (owner,
// 2026-12-26): say the AI agent replies from your business details.

const BEFORE = [
  ['Orders in DMs and calls', 'Orders on one list, each with its next step'],
  ['“Is this in stock?” all day', 'The store shows what is left'],
  ['Totals on a calculator', 'Offers, GST and delivery added up for you'],
  ['Payment screenshots', 'Cash on delivery, or online through your own Razorpay'],
  ['“Where is my order?” calls', 'Customers follow the order themselves']
]
function Change() {
  const [done, setDone] = useState<number[]>([])
  const all = done.length === BEFORE.length
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head">
          <h2>{all ? 'That is a shop you can close at night.' : 'Which of these is your day?'}</h2>
          <p>{all ? 'Everything is in one place, and customers help themselves.' : 'Tap each one to see it with a KeenPlaza store.'}</p>
        </div>
        <div>
          <button type="button" className="dk-btn dk-big" onClick={() => setDone(all ? [] : BEFORE.map((_, i) => i))}>{all ? 'Back to the old day' : 'Fix them all'}</button>
        </div>
      </div>
      <div className="dk-stack" style={{ gap: 10 }}>
        {BEFORE.map(([a, b], i) => {
          const on = done.includes(i)
          return (
            <button key={a} type="button" className="dk-tile" aria-pressed={on} onClick={() => setDone(on ? done.filter((x) => x !== i) : [...done, i])}>
              {on ? b : a}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const COLOURS = [['Violet', '#5b3df5'], ['Green', '#0f6b52'], ['Rose', '#b3265a'], ['Rust', '#a8431a'], ['Black', '#1e2025']]
function Store({ shop, trade, setName }: { shop: string; trade: Trade; setName: (v: string) => void }) {
  const [c, setC] = useState(COLOURS[1][1])
  const [bag, setBag] = useState<number[]>([])
  const slug = shop.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'yourstore'
  const total = bag.reduce((s, i) => s + trade.products[i].price, 0)
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>Your own store, in your colours.</h2><p>Change the name and colour, then shop like a customer. It opens in any phone browser.</p></div>
        <div className="dk-fields" style={{ maxWidth: 420, marginTop: 0 }}><label>Store name<input value={shop} maxLength={28} onChange={(e) => setName(e.target.value)} /></label></div>
        <div className="dk-swatches" role="group" aria-label="Store colour">
          {COLOURS.map(([n, hex]) => <button key={n} type="button" aria-label={n} aria-pressed={hex === c} style={{ background: hex }} onClick={() => setC(hex)} />)}
        </div>
      </div>
      <div className="dk-card">
        <div className="dk-site-bar">{slug}.shop.keenplaza.com</div>
        <div className="dk-row dk-between" style={{ background: c, color: '#fff', padding: '16px 18px', transition: 'background-color .3s' }}>
          <span><b style={{ display: 'block', fontSize: 22, lineHeight: 1.15 }}>{shop}</b>{trade.head}</span>
          <b aria-live="polite">Bag: {bag.length ? `${bag.length} for ${inr(total)}` : 'empty'}</b>
        </div>
        <div className="kp-ppt-products">
          {trade.products.map((p, i) => {
            const on = bag.includes(i)
            return (
              <div key={p.name}>
                <Photo id={p.photo} alt={p.name} />
                <b>{p.name}</b>
                <span>{inr(p.price)}</span>
                <button type="button" className="dk-btn" style={{ background: on ? '#1e2025' : c }} aria-label={`${on ? 'Remove' : 'Add'} ${p.name}`} onClick={() => setBag(on ? bag.filter((x) => x !== i) : [...bag, i])}>{on ? 'Remove' : 'Add'}</button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

const START = [6, 4, 3, 5, 2, 7]
function Stock({ trade }: { trade: Trade }) {
  const [n, setN] = useState(START)
  const [last, setLast] = useState('Tap a count to sell one piece.')
  const cells = trade.kinds.flatMap((k) => trade.sizes.map((s) => `${k}, ${s}`))
  const low = cells.filter((_, i) => n[i] > 0 && n[i] <= 2)
  const out = cells.filter((_, i) => n[i] === 0)
  const sell = (i: number) => {
    setN(n.map((x, j) => (j === i ? x - 1 : x)))
    setLast(`Sold one: ${cells[i]}. Only that count changed.`)
  }
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>Never sell what you no longer have.</h2><p>Every size and colour has its own count. Stock is held while a customer pays, so two people cannot buy the last piece.</p></div>
        <p aria-live="polite"><b>{last}</b></p>
        <div><button type="button" className="dk-btn dk-quiet" onClick={() => { setN(START); setLast('Delivery received. Counts are back up.') }}>Receive a delivery</button></div>
      </div>
      <div className="dk-stack">
        <div className="dk-card dk-pad dk-scroll-x" style={{ overflowX: 'auto' }}>
          <table className="kp-ppt-stock">
            <thead><tr><td />{trade.sizes.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
            <tbody>
              {trade.kinds.map((k, r) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  {trade.sizes.map((s, col) => {
                    const i = r * 3 + col
                    return <td key={s}><button type="button" data-low={n[i] <= 2 || undefined} disabled={n[i] === 0} aria-label={`${k}, ${s}: ${n[i]} left. Sell one`} onClick={() => sell(i)}>{n[i] || 'Sold out'}</button></td>
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="dk-card dk-pad">
          <h3>Needs restock</h3>
          <p className="dk-muted" aria-live="polite">{[...out.map((x) => `${x} (sold out)`), ...low.map((x) => `${x} (low)`)].join(' · ') || 'Nothing right now'}</p>
        </div>
      </div>
    </div>
  )
}

const FEE = 60
function Pricing({ trade }: { trade: Trade }) {
  const p = trade.products[0]
  const [qty, setQty] = useState(2)
  const [off, setOff] = useState(10)
  const [gst, setGst] = useState(5)
  const [coupon, setCoupon] = useState(false)
  const [free, setFree] = useState(3000)
  const [pay, setPay] = useState('cod')
  const items = p.price * qty
  const offer = Math.round((items * off) / 100)
  const code = coupon ? Math.min(100, items - offer) : 0
  const net = items - offer - code
  const tax = Math.round((net * gst) / 100)
  const fee = net >= free ? 0 : FEE
  return (
    <>
      <div className="dk-head"><h2>The right total, every time.</h2><p>Set your offers and free delivery, and confirm your GST codes. Move the controls and watch the bill.</p></div>
      <div className="dk-2 dk-even">
        <div className="dk-card dk-pad dk-fields" style={{ marginTop: 0 }}>
          <label>Quantity: {qty}<input type="range" min={1} max={10} value={qty} onChange={(e) => setQty(+e.target.value)} /></label>
          <label>Your offer: {off}% off<input type="range" min={0} max={50} step={5} value={off} onChange={(e) => setOff(+e.target.value)} /></label>
          <label>Free delivery above {inr(free)}<input type="range" min={500} max={10000} step={500} value={free} onChange={(e) => setFree(+e.target.value)} /></label>
          <div className="dk-stack" style={{ gap: 8 }}><b>GST rate of the HSN code you confirm</b><Pick label="GST rate" options={[0, 5, 18].map((x) => ({ id: x, label: `${x}%` }))} value={gst} onChange={setGst} /></div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}><input type="checkbox" checked={coupon} onChange={() => setCoupon(!coupon)} />Coupon WELCOME100</label>
        </div>
        <div className="dk-card dk-pad dk-stack">
          <h3>Customer’s bill</h3>
          <div className="dk-bill" aria-live="polite">
            <div><span>{p.name} × {qty}</span><span>{inr(items)}</span></div>
            <div><span>Offer</span><span>−{inr(offer)}</span></div>
            {coupon ? <div><span>Coupon</span><span>−{inr(code)}</span></div> : null}
            <div><span>GST {gst}%</span><span>{inr(tax)}</span></div>
            <div><span>Delivery</span><span>{fee ? inr(fee) : 'Free'}</span></div>
            <div className="dk-total"><span>Total</span><span>{inr(net + tax + fee)}</span></div>
          </div>
          <p className="dk-muted">{fee ? `Add ${inr(free - net)} more for free delivery.` : 'This order gets free delivery.'}</p>
          <Pick label="Payment" options={[{ id: 'cod', label: 'Cash on delivery' }, { id: 'online', label: 'Pay online' }]} value={pay} onChange={setPay} />
          <p className="dk-muted">{pay === 'cod' ? 'You collect cash when it is delivered.' : 'The money settles to your own Razorpay account.'}</p>
        </div>
      </div>
    </>
  )
}

const NEXT = ['Mark as paid', 'Confirm the order', 'Mark as packed', 'Hand to your courier', 'Out for delivery', 'Mark as delivered', 'Show the next order']
function Orders({ shop, trade }: { shop: string; trade: Trade }) {
  const [at, setAt] = useState(1)
  return (
    <div className="dk-2 dk-even">
      <div className="dk-stack">
        <div className="dk-head"><h2>Every order, one clear next step.</h2><p>You press one button. Your customer sees the same step, so they do not need to call.</p></div>
        <div className="dk-card dk-pad dk-stack">
          <div className="dk-row dk-between"><h3>Order 1042 · {trade.products[0].name}</h3><span className="dk-tag" data-k={at === 6 ? 'ok' : undefined}>{ORDER_STEPS[at].title}</span></div>
          <p className="dk-muted">What you see. Use your own delivery person or courier, or book one from the order with your own Shiprocket account.</p>
          <div><button type="button" className="dk-btn" onClick={() => setAt((at + 1) % 7)}>{NEXT[at]}</button></div>
        </div>
        <Sample />
      </div>
      <div className="dk-card dk-pad">
        <h3>What your customer sees at {shop}</h3>
        <ol className="kp-ppt-steps">
          {ORDER_STEPS.map((s, i) => <li key={s.title} data-done={i <= at || undefined} aria-current={i === at ? 'step' : undefined}><b>{s.title}</b><span>{s.text}</span></li>)}
        </ol>
      </div>
    </div>
  )
}

function After({ trade }: { trade: Trade }) {
  const [ret, setRet] = useState('')
  const [stars, setStars] = useState(5)
  const [hidden, setHidden] = useState(false)
  // 24 sample reviews averaging 4.5, plus this one while it is shown
  const count = hidden ? 24 : 25
  const avg = (108 + (hidden ? 0 : stars)) / count
  return (
    <>
      <div className="dk-head"><h2>Good after the sale too.</h2><p>You decide on returns, and real buyers tell the next customer they can trust you.</p></div>
      <div className="dk-2 dk-even">
        <div className="dk-card dk-pad dk-stack">
          <h3>Return request</h3>
          <p>{trade.products[1].name}, delivered 2 days ago. Paid online. Reason: “Not what I expected.”</p>
          {ret ? null : <div className="dk-row"><button type="button" className="dk-btn" onClick={() => setRet('yes')}>Accept</button><button type="button" className="dk-btn dk-quiet" onClick={() => setRet('no')}>Decline</button></div>}
          <p aria-live="polite">{ret === 'yes' ? <span className="dk-tag" data-k="ok">Accepted. {inr(trade.products[1].price)} is refunded online.</span> : ret === 'no' ? <span className="dk-tag" data-k="warn">Declined. The customer is told.</span> : null}</p>
          {ret ? <div><button type="button" className="dk-btn dk-quiet" onClick={() => setRet('')}>Try the other answer</button></div> : null}
          <p className="dk-muted">You set the return days for each product, or no returns.</p>
        </div>
        <div className="dk-card dk-pad dk-stack">
          <div className="dk-row dk-between"><h3>{trade.products[0].name}</h3><span aria-live="polite"><b>{avg.toFixed(1)}</b> out of 5, {count} reviews</span></div>
          <div className="kp-ppt-stars" role="group" aria-label="Your rating">
            {[1, 2, 3, 4, 5].map((s) => <button key={s} type="button" aria-label={`${s} out of 5`} aria-pressed={s === stars} data-on={s <= stars || undefined} onClick={() => { setStars(s); setHidden(false) }}>★</button>)}
          </div>
          <p>{hidden ? 'This review is hidden, and its stars no longer count.' : `“${stars > 3 ? 'Exactly like the photo. Will order again.' : 'It was fine, but the box was damaged.'}”`}</p>
          <div className="dk-row"><span className="dk-tag" data-k="ok">Verified purchase</span><button type="button" className="dk-btn dk-quiet" onClick={() => setHidden(!hidden)}>{hidden ? 'Show the review' : 'Hide the review'}</button></div>
        </div>
      </div>
      <Sample />
    </>
  )
}

const DAYS = { 7: [4, 6, 5, 8, 7, 11, 12], 30: [22, 31, 28, 36, 41, 47], 90: [96, 118, 131, 127, 149, 171] } as const
type Period = keyof typeof DAYS
function Reports({ trade }: { trade: Trade }) {
  const [d, setD] = useState<Period>(30)
  const bars = DAYS[d]
  const orders = bars.reduce<number>((a, b) => a + b, 0)
  const avg = trade.products[0].price * 1.4
  const top = Math.max(...bars)
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>See what sells, and what sits.</h2><p>Reports fill themselves from your orders. Compare with the period before, and download sales and products as CSV.</p></div>
        <Pick label="Period" options={([7, 30, 90] as Period[]).map((x) => ({ id: x, label: `${x} days` }))} value={d} onChange={setD} />
        <Sample>Sample data</Sample>
      </div>
      <div className="dk-card dk-pad dk-stack">
        <div className="kp-ppt-figures" aria-live="polite">
          <div><span>Revenue</span><b>{inr(orders * avg)}</b></div>
          <div><span>Orders</span><b>{orders}</b></div>
          <div><span>Average order</span><b>{inr(avg)}</b></div>
        </div>
        <div className="kp-ppt-bars" role="img" aria-label={`Orders over ${d} days, from ${bars[0]} at the start to ${bars[bars.length - 1]} at the end`}>
          {bars.map((b, i) => <div key={i}><span>{b}</span><i style={{ height: `${(b / top) * 100}%` }} /></div>)}
        </div>
        <p className="dk-muted">Orders {d === 7 ? 'each day' : d === 30 ? 'every 5 days' : 'every 15 days'}</p>
        <div className="dk-row dk-between"><span>Best seller: <b>{trade.products[0].name}</b></span><span>Did not sell: <b>{trade.products[3].name}</b></span></div>
      </div>
    </div>
  )
}

const TILES: Tile[] = [
  { t: 'Online store', s: 'Your colours, your home page and your catalog at yourstore.shop.keenplaza.com, or on your own domain. Works on phones and computers.', to: 'store' },
  { t: 'Android app', s: 'Your shop as its own app, with your name, icon and colour. Build it with one button and publish it from your own Google Play account. Shoppers can search, save items, share a product and order again.', to: 'app' },
  { t: 'AI agent on your store', s: 'KeenVector’s AI agent replies to shoppers according to your business details.', to: 'agent' },
  { t: 'Sizes and colours', s: 'Each combination has its own photo, price and stock. Add them together on one grid.', to: 'stock' },
  { t: 'Edit photos with AI', s: 'Say what to change, like “plain white background”, and compare before you use it. Needs your own Google Gemini key.', to: 'photos' },
  { t: 'Stock', s: 'Type the shelf count or receive a delivery on one grid. Several warehouses, with transfers and a restock list.', to: 'stock' },
  { t: 'Offers and coupons', s: 'Offers on products, brands or whole categories, scheduled ahead if you like, plus coupon codes.', to: 'pricing' },
  { t: 'GST and delivery', s: 'GST from the HSN code you confirm for each category, your own delivery fees, and free delivery above an amount.', to: 'pricing' },
  { t: 'Payments', s: 'Cash on delivery, and online payment through your own Razorpay account. Turn either off.', to: 'pricing' },
  { t: 'COD rules', s: 'A COD fee, an order limit, PIN codes without COD, and a confirm step before you pack.', to: 'cod' },
  { t: 'Orders', s: 'Separate lists for what to pack, what is shipped and what came back. Print an invoice from the order, or save it as PDF.', to: 'orders' },
  { t: 'Order updates on WhatsApp', s: 'Customers hear when an order is confirmed, shipped, out for delivery, delivered or cancelled. Sent through KeenVector.', to: 'journey' },
  { t: 'Couriers', s: 'Compare couriers and book one from the order, with your own Shiprocket account. If a delivery fails, record the next try or the return.', to: 'connect' },
  { t: 'Returns and refunds', s: 'You accept or decline each request. Online orders refund automatically.', to: 'after' },
  { t: 'Reviews', s: 'Star ratings from signed-in customers, with a verified purchase badge.', to: 'after' },
  { t: 'Customers', s: 'A list with addresses and recent orders, grouped by orders, spend or last order. Give one group its own offer.' },
  { t: 'Reports', s: 'Sales, best sellers, products that did not sell and repeat customers. Download as CSV.', to: 'reports' },
  { t: 'Profit and GST', s: 'What you earned each month after product cost, and a GST report for your accountant.', to: 'money' },
  { t: 'Pages and enquiries', s: 'Write your About us and Contact us pages. Messages from shoppers arrive in one list.' },
  { t: 'Your own domain', s: 'Your store starts on a free keenplaza.com address. Tell us your domain, and we connect it for you.', to: 'connect' },
  { t: 'Connected accounts', s: 'Razorpay, Shiprocket, Google Play and KeenVector, each in your own name.', to: 'connect' }
]

export function useSlides(): Slide[] {
  const [name, setName] = useState('')
  const [tradeId, setTrade] = useState(TRADES[0].id)
  const trade = TRADES.find((t) => t.id === tradeId)!
  const shop = name.trim() ? name : trade.name
  return [
    {
      id: 'start', name: 'Start',
      body: ({ go }) => (
        <div className="dk-2">
          <div className="dk-stack">
            <div className="dk-head"><h1>From DMs to a real store.</h1><p>Type your shop’s name and see it open: products, stock, orders, an Android app and an AI agent. Try everything as you go.</p></div>
            <CoverForm name={name} setName={setName} placeholder={trade.name} trades={TRADES} trade={tradeId} setTrade={setTrade} onStart={() => go('change')} />
          </div>
          <div className="dk-card" aria-hidden="true">
            <div className="dk-pad"><b style={{ fontSize: 'clamp(24px,2.4vw,34px)', lineHeight: 1.1, overflowWrap: 'anywhere' }}>{shop}</b><p className="dk-muted">{trade.head}</p></div>
            <div className="kp-ppt-cover">{trade.products.slice(0, 2).map((p) => <Photo key={p.name} id={p.photo} alt={p.name} />)}</div>
          </div>
        </div>
      )
    },
    { id: 'change', name: 'Before and after', body: () => <Change /> },
    { id: 'journey', name: 'One order', body: ({ active }) => <OrderStory active={active} /> },
    { id: 'trades', name: 'Every kind of shop', body: ({ active }) => <TradeStreet key={tradeId} active={active} trade={tradeId} /> },
    { id: 'store', name: 'Your store', body: () => <Store key={tradeId} shop={name || trade.name} trade={trade} setName={setName} /> },
    { id: 'app', name: 'Your Android app', body: ({ active }) => <StoreApp key={tradeId} shop={shop} trade={trade} active={active} /> },
    {
      id: 'agent', name: 'AI agent', tone: 'dark',
      body: ({ active }) => (
        <>
          <div className="dk-head"><h2>An AI agent that replies according to your business details.</h2></div>
          <AgentDemo key={tradeId} agent={trade.agent} business={shop} sub="AI agent" active={active} />
          <Sample>A demo of how replies follow your details. The agent on your store comes from KeenVector.</Sample>
        </>
      )
    },
    { id: 'stock', name: 'Stock', body: () => <Stock key={tradeId} trade={trade} /> },
    { id: 'photos', name: 'Edit photos with AI', body: ({ active }) => <PhotoEdit key={tradeId} trade={trade} active={active} /> },
    { id: 'pricing', name: 'Prices and payment', body: () => <Pricing trade={trade} /> },
    { id: 'cod', name: 'COD rules', body: () => <CodRules /> },
    { id: 'orders', name: 'Orders', body: () => <Orders shop={shop} trade={trade} /> },
    { id: 'after', name: 'Returns and reviews', body: () => <After trade={trade} /> },
    { id: 'reports', name: 'Reports', body: () => <Reports trade={trade} /> },
    { id: 'money', name: 'Profit and GST', body: () => <Money trade={trade} /> },
    { id: 'connect', name: 'Connections', body: () => <Connect /> },
    { id: 'everything', name: 'Everything you get', body: ({ go }) => <><div className="dk-head"><h2>Everything in one admin.</h2><p>Pick any feature to read about it.</p></div><Everything tiles={TILES} go={go} /></> },
    {
      id: 'keenvector', name: 'With KeenVector', tone: 'dark',
      body: () => (
        <>
          <div className="dk-head"><h2>Customers message you too? KeenVector is in the plan.</h2><p>KeenPlaza takes the orders. KeenVector, from the same team, talks to your customers.</p></div>
          <div className="dk-2 dk-even">
            <div className="dk-card dk-pad dk-stack"><h3>KeenPlaza</h3><p>Your store, stock, prices, orders, returns and reports.</p></div>
            <div className="dk-card dk-pad dk-stack"><h3>KeenVector</h3><p>WhatsApp, Instagram, website chat and email in one inbox, with an AI agent that replies according to your business details.</p><p>KeenVector is a Meta Tech Provider: you connect your own WhatsApp and Instagram, with no reseller in between.</p><div><a className="dk-btn" href="https://www.keenvector.in/ppt">See the KeenVector tour</a></div></div>
          </div>
        </>
      )
    },
    {
      id: 'begin', name: 'Open your store',
      body: ({ go, active }) => (
        <div className="dk-2 dk-even">
          <div className="dk-stack">
          <div className="dk-head"><h2>{name.trim() ? `Open ${name.trim()} this week.` : 'Open your store this week.'}</h2><p>Bring your product photos, prices and a phone number. We set it up with you, and your first 3 months are free.</p></div>
          <div className="dk-row">
            <a className="dk-btn dk-big" href={SIGNUP_URL}>Sign up</a>
            {WHATSAPP_URL ? <a className="dk-btn dk-big dk-quiet" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Talk to us on WhatsApp</a> : null}
            <button type="button" className="dk-btn dk-big dk-quiet" onClick={() => go('start')}>Start over</button>
          </div>
          <p className="dk-lead">After the free months, {PLAN.name} is {PLAN.monthly} per month or {PLAN.yearly} per year, plus taxes. KeenVector message charges are extra. We email you before any billing starts.</p>
          </div>
          <ShopStreet active={active} />
        </div>
      )
    }
  ]
}
