import { useState } from 'react'
import type { Trade } from './data'
import { inr, Pick, Sample } from './demos'

// Settings > Payments > Cash on delivery rules, and Analytics > Profit and GST report in the store admin.

const FEES = [{ id: 0, label: 'No fee' }, { id: 30, label: '₹30' }, { id: 50, label: '₹50' }]
const LIMITS = [{ id: 0, label: 'No limit' }, { id: 2000, label: '₹2,000' }, { id: 5000, label: '₹5,000' }]
const SHOPPERS = [
  { who: 'Priya S.', total: 1499, pin: '411001', refused: 0 },
  { who: 'Rohan M.', total: 6200, pin: '560001', refused: 0 },
  { who: 'Imran K.', total: 899, pin: '744101', refused: 0 },
  { who: 'Meera J.', total: 1250, pin: '380001', refused: 2 }
]
export function CodRules() {
  const [fee, setFee] = useState(0)
  const [max, setMax] = useState(0)
  const [pin, setPin] = useState(false)
  const [refused, setRefused] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const why = (s: (typeof SHOPPERS)[number]) =>
    max && s.total > max ? `Over ${inr(max)}` : pin && s.pin === '744101' ? 'PIN code is on your list' : refused && s.refused >= 2 ? `Refused ${s.refused} parcels before` : ''
  return (
    <>
      <div className="dk-head"><h2>Cash on delivery, on your terms.</h2><p>Set your rules and see who can still pay cash at the door.</p></div>
      <div className="dk-2 dk-even">
        <div className="dk-card dk-pad dk-stack">
          <div className="dk-stack" style={{ gap: 8 }}><b>COD fee</b><Pick label="COD fee" options={FEES} value={fee} onChange={setFee} /></div>
          <div className="dk-stack" style={{ gap: 8 }}><b>COD only up to</b><Pick label="COD only up to" options={LIMITS} value={max} onChange={setMax} /></div>
          <label className="dk-row"><input type="checkbox" checked={pin} onChange={() => setPin(!pin)} />No COD at PIN code 744101</label>
          <label className="dk-row"><input type="checkbox" checked={refused} onChange={() => setRefused(!refused)} />Stop COD after 2 refused parcels</label>
          <label className="dk-row"><input type="checkbox" checked={confirm} onChange={() => setConfirm(!confirm)} />Ask customers to confirm first</label>
        </div>
        <ul className="dk-card dk-list" aria-live="polite">
          {SHOPPERS.map((s) => {
            const no = why(s)
            return (
              <li key={s.who}>
                <div className="dk-main-text"><b>{s.who}, {inr(s.total)}</b><span>{no || (fee ? `Pays ${inr(s.total + fee)} at the door, fee included` : `Pays ${inr(s.total)} at the door`)}</span></div>
                <span className="dk-tag" data-k={no ? 'warn' : 'ok'}>{no ? 'Pays online' : confirm ? 'Cash, once confirmed' : 'Cash is fine'}</span>
              </li>
            )
          })}
          <li className="dk-muted">{confirm ? 'Customers get a link and tap Confirm or Cancel. A cancelled order puts its stock back.' : 'Fewer parcels come back when customers confirm first.'}</li>
        </ul>
      </div>
      <Sample />
    </>
  )
}

const SOLD = [24, 9, 14, 30]
const VIEWS = [{ id: 'profit', label: 'Profit' }, { id: 'gst', label: 'GST report' }] as const
export function Money({ trade }: { trade: Trade }) {
  const [view, setView] = useState<string>('profit')
  const [cost, setCost] = useState(60)
  const [home, setHome] = useState(70)
  const sales = trade.products.reduce((s, p, i) => s + p.price * SOLD[i], 0)
  const spent = Math.round((sales * cost) / 100)
  const tax = Math.round(sales * 0.18)
  const half = Math.round((tax * home) / 200)
  const figures = view === 'profit'
    ? [['Sales', inr(sales)], ['Product cost', inr(spent)], ['Profit', inr(sales - spent)], ['Margin', `${100 - cost}%`]]
    : [['Taxable sales', inr(sales)], ['CGST', inr(half)], ['SGST', inr(half)], ['IGST', inr(tax - half * 2)]]
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>Know what you earned, and what tax to report.</h2><p>Two monthly reports, made from your orders. Move the slider and see the numbers follow.</p></div>
        <Pick label="Report" options={VIEWS} value={view} onChange={setView} />
        <Sample>Sample month. Prices before GST, at an example rate of 18%.</Sample>
      </div>
      <div className="dk-card dk-pad dk-stack">
        <div className="kp-ppt-figures kp-ppt-four" aria-live="polite">{figures.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div>
        {view === 'profit' ? (
          <>
            <label className="dk-stack" style={{ gap: 6 }}><span>For every ₹100 you sell, the products cost you <b>₹{cost}</b></span><input type="range" min={30} max={90} step={5} value={cost} onChange={(e) => setCost(Number(e.target.value))} /></label>
            <p className="dk-muted">Profit here is sales less the cost price you enter. Courier charges, ads, rent and salaries are not counted.</p>
          </>
        ) : (
          <>
            <label className="dk-stack" style={{ gap: 6 }}><span>Sales inside your own state: <b>{home}%</b></span><input type="range" min={0} max={100} step={10} value={home} onChange={(e) => setHome(Number(e.target.value))} /></label>
            <p className="dk-muted">Split by HSN code, by state and by order. Download it as CSV for your accountant.</p>
          </>
        )}
      </div>
    </div>
  )
}
