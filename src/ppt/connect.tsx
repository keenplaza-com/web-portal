import { useEffect, useState } from 'react'
import { ArtCard } from '../Art'
import type { Trade } from './data'
import { inr, Pick, Sample } from './demos'

// The store's Android app (kb/13-mobile-apps.md, kb/portals/tenant-app.md) and the outside accounts a store
// connects. Android only: say so. No push notifications yet, so none are promised.

const TABS = [{ id: 'home', label: 'Home' }, { id: 'bag', label: 'Bag' }, { id: 'orders', label: 'Orders' }] as const
const COLOURS = [['Green', '#0f6b52'], ['Violet', '#5b3df5'], ['Rose', '#b3265a'], ['Rust', '#a8431a'], ['Black', '#1e2025']]
const STAGES = ['', 'Waiting to start', 'Making your app', 'Signing it with your own key']
export function StoreApp({ shop, trade, active }: { shop: string; trade: Trade; active: boolean }) {
  const [c, setC] = useState(COLOURS[0][1])
  const [tab, setTab] = useState<string>('home')
  const [bag, setBag] = useState<number[]>([])
  const [stage, setStage] = useState(0)
  const [versions, setVersions] = useState(0)
  useEffect(() => {
    if (!stage || !active) return
    const t = setTimeout(() => {
      if (stage === 3) setVersions((v) => v + 1)
      setStage(stage === 3 ? 0 : stage + 1)
    }, 1100)
    return () => clearTimeout(t)
  }, [stage, active])
  return (
    <div className="dk-2 dk-even">
      <div className="dk-stack" style={{ alignContent: 'center' }}>
        <div className="dk-head"><h2>Your shop, as its own Android app.</h2><p>Your name, icon and colour on your customer’s phone. Press one button and KeenPlaza makes it. No developer needed.</p></div>
        <div className="dk-swatches" role="group" aria-label="App colour">
          {COLOURS.map(([n, hex]) => <button key={n} type="button" aria-label={n} aria-pressed={hex === c} style={{ background: hex }} onClick={() => setC(hex)} />)}
        </div>
        <div className="dk-card dk-pad dk-stack">
          <div className="dk-row dk-between">
            <button type="button" className="dk-btn" disabled={stage > 0} onClick={() => setStage(1)}>{stage ? 'Building' : 'Build app'}</button>
            <span aria-live="polite">{stage ? STAGES[stage] : versions ? <span className="dk-tag" data-k="ok">Version 1.0.{versions} is ready</span> : 'No versions yet'}</span>
          </div>
          <div className="kp-ppt-progress"><i style={{ width: stage ? `${stage * 30}%` : versions ? '100%' : 0, background: c }} /></div>
          <p className="dk-muted">Sped up here. A real build can take up to 75 minutes. Then share the file, or publish it from your own Google Play account.</p>
        </div>
        <ul className="kp-ppt-points">
          <li>New products, prices and offers show in the app without a new build</li>
          <li>Links to your store open in the app</li>
          <li>On iPhone, your store opens in the browser</li>
        </ul>
      </div>
      <div className="kp-ppt-phone">
        <div className="kp-ppt-app-top" style={{ background: c }}><span className="kp-ppt-icon" style={{ color: c }} aria-hidden="true">{shop.trim().charAt(0).toUpperCase() || 'S'}</span><b>{shop}</b></div>
        <div className="kp-ppt-app-body">
          {tab === 'home' ? (
            <div className="kp-ppt-app-grid">
              {trade.products.map((p, i) => {
                const on = bag.includes(i)
                return (
                  <div key={p.name}>
                    <ArtCard kind={p.kind} tone={p.tone} bg={trade.bg} ratio="4 / 3" />
                    <b>{p.name}</b>
                    <button type="button" className="dk-chip" aria-label={`${on ? 'Take out' : 'Put'} ${p.name} ${on ? 'of' : 'in'} the app bag`} aria-pressed={on} onClick={() => setBag(on ? bag.filter((x) => x !== i) : [...bag, i])}>{on ? 'In bag' : inr(p.price)}</button>
                  </div>
                )
              })}
            </div>
          ) : tab === 'bag' ? (
            bag.length ? (
              <div className="dk-bill">
                {bag.map((i) => <div key={i}><span>{trade.products[i].name}</span><span>{inr(trade.products[i].price)}</span></div>)}
                <div className="dk-total"><span>Items</span><span>{inr(bag.reduce((s, i) => s + trade.products[i].price, 0))}</span></div>
              </div>
            ) : <p className="dk-muted">Your bag is empty. Add something from Home.</p>
          ) : (
            <div className="dk-stack"><b>{trade.products[1].name}</b><span className="dk-tag" style={{ justifySelf: 'start' }}>Out for delivery</span><p className="dk-muted">Customers follow each step here, and can order again.</p></div>
          )}
        </div>
        <div className="kp-ppt-app-tabs" role="group" aria-label="App screens">
          {TABS.map((t) => <button key={t.id} type="button" aria-pressed={t.id === tab} style={t.id === tab ? { color: c } : undefined} onClick={() => setTab(t.id)}>{t.label}{t.id === 'bag' && bag.length ? ` (${bag.length})` : ''}</button>)}
        </div>
      </div>
    </div>
  )
}

const LINKS = [
  { id: 'pay', label: 'Razorpay', t: 'Online payments', s: 'Customers pay by UPI or card, and the money settles to your own Razorpay account.', you: 'Paste your Razorpay keys once, in Settings.' },
  { id: 'ship', label: 'Shiprocket', t: 'Couriers', s: 'Compare couriers and book one from the order. You pay Shiprocket directly.', you: 'Connect your own Shiprocket account.' },
  { id: 'domain', label: 'Your domain', t: 'Your own web address', s: 'Your store opens at your own name, with https.', you: 'Tell us the domain, and we connect it for you.' },
  { id: 'play', label: 'Google Play', t: 'Your app in the Play Store', s: 'Publish your Android app under your own Google Play account.', you: 'Upload the file KeenPlaza makes for you.' },
  { id: 'gemini', label: 'Google Gemini', t: 'Edit photos with AI', s: 'Say what to change in a product photo and see the result before you use it. Google charges you directly for each edit.', you: 'Create a Gemini key with Google, set up billing there, and paste the key once.' },
  { id: 'kv', label: 'KeenVector', t: 'Messages and AI agent', s: 'WhatsApp, Instagram, website chat and email in one inbox. Webhooks tell your other software about each message, and connectors let the AI agent look things up in it.', you: 'It is part of your KeenPlaza plan.' }
] as const
export function Connect() {
  const [on, setOn] = useState<string[]>([])
  const [k, setK] = useState<string>('pay')
  const x = LINKS.find((l) => l.id === k)!
  const live = on.includes(k)
  return (
    <>
      <div className="dk-head"><h2>Connect the accounts you already have.</h2><p>Your payments, courier, domain and app stay in your name. Pick one to see what it adds.</p></div>
      <Pick label="Account" options={LINKS.map((l) => ({ id: l.id, label: on.includes(l.id) ? `${l.label} ✓` : l.label }))} value={k} onChange={setK} />
      <div className="dk-card dk-pad dk-detail">
        <div><h3>{x.t}</h3><p>{x.s}</p><p><b>What you do:</b> {x.you}</p></div>
        <button type="button" className={`dk-btn ${live ? 'dk-quiet' : ''}`} onClick={() => setOn(live ? on.filter((i) => i !== k) : [...on, k])}>{live ? 'Disconnect' : `Connect ${x.label}`}</button>
      </div>
      <div className="dk-row dk-between"><Sample>Demo only: nothing is connected for real.</Sample><p aria-live="polite"><b>{on.length} of {LINKS.length} connected</b></p></div>
    </>
  )
}
