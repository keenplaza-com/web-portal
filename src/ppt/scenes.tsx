import { useState } from 'react'
import { USE_CASES } from '../content'
import { HeroScene } from '../hero/HeroScene'
import { STEPS } from '../live/GodownLive'
import { SKY } from '../live/TradesLive'
import { useMedia } from '../live/useSteps'
import { Pick } from './demos'

// The website's 3D scenes as slides. Each scene is on the page only while its slide is open, so a tour never
// runs two at once. The order plays by
// itself until a step is picked; the street stays at the shop that is picked.

const STREET = `kp-ppt-scene ${SKY}`

export function OrderStory({ active }: { active: boolean }) {
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<{ n: number }>()
  const still = useMedia('(prefers-reduced-motion: reduce)')
  return (
    <>
      <div className="dk-head"><h2>One order, from her phone to her door.</h2></div>
      <div className="kp-ppt-side">
        <div>{active ? <HeroScene name="godown" picked={picked} onStep={setStep} className={STREET} /> : null}</div>
        <div className="dk-stack">
          <Pick label="Step of the order" options={STEPS.map((s, i) => ({ id: i, label: s.title }))} value={step} onChange={(i) => { setStep(i); setPicked({ n: i }) }} />
          <p className="kp-ppt-step" aria-live={still || picked ? 'polite' : 'off'}>{STEPS[step].text}</p>
        </div>
      </div>
      <p className="dk-sample">Example order. The WhatsApp order updates are sent through KeenVector.</p>
    </>
  )
}

export function TradeStreet({ active, trade }: { active: boolean; trade: string }) {
  // it starts at the trade chosen on the first slide
  const [at, setAt] = useState(() => Math.max(USE_CASES.findIndex((u) => u.id === trade), 0))
  const [picked, setPicked] = useState({ n: at })
  return (
    <>
      <div className="dk-head"><h2>Whatever you sell, it fits.</h2></div>
      <div className="kp-ppt-side">
        <div>{active ? <HeroScene name="trades" picked={picked} onStep={setAt} className={STREET} /> : null}</div>
        <div className="dk-stack">
          <Pick label="Kind of shop" options={USE_CASES.map((u, i) => ({ id: i, label: u.label }))} value={at} onChange={(i) => { setAt(i); setPicked({ n: i }) }} />
          <p className="kp-ppt-step" aria-live="polite">{USE_CASES[at].head}</p>
        </div>
      </div>
    </>
  )
}

export function ShopStreet({ active }: { active: boolean }) {
  return active ? <HeroScene name="shops" className={STREET} /> : null
}
