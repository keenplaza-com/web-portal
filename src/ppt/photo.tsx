import { useEffect, useState } from 'react'
import { ProductArt } from '../Art'
import type { Trade } from './data'
import { Sample } from './demos'

// Edit with AI on a product's Photos tab (kb/services/media.md 6.3). The store brings its own Google Gemini key.

const IDEAS = ['Plain white background', 'Brighter, with even light', 'Straighten and centre the product', 'Soft shadow under the product']
type Step = 'idle' | 'busy' | 'ready' | 'used'
function Photo({ trade, done }: { trade: Trade; done: string[] }) {
  const has = (i: number) => done.includes(IDEAS[i])
  const p = trade.products[0]
  return (
    <div className="kp-ppt-photo" data-plain={has(0)} style={{ filter: has(1) ? undefined : 'brightness(.7) sepia(.25)' }}>
      <div style={{ transform: has(2) ? undefined : 'translate(9%, 4%) rotate(-11deg)', filter: has(3) ? 'drop-shadow(0 14px 10px rgb(0 0 0 / .32))' : undefined }}><ProductArt kind={p.kind} tone={p.tone} /></div>
    </div>
  )
}
export function PhotoEdit({ trade, active }: { trade: Trade; active: boolean }) {
  const [picked, setPicked] = useState<string[]>([IDEAS[0]])
  const [shown, setShown] = useState<string[]>([])
  const [step, setStep] = useState<Step>('idle')
  useEffect(() => {
    if (step !== 'busy' || !active) return
    const t = setTimeout(() => {
      setShown(picked)
      setStep('ready')
    }, 1300)
    return () => clearTimeout(t)
  }, [step, active, picked])
  const ready = step === 'ready' || step === 'used'
  return (
    <div className="dk-2">
      <div className="dk-stack">
        <div className="dk-head"><h2>Phone photo in, shop photo out.</h2><p>Say what to change in a product photo, and AI edits it. Pick a few changes and try.</p></div>
        <div className="dk-row" role="group" aria-label="What should change?">
          {IDEAS.map((t) => <button key={t} type="button" className="dk-chip" aria-pressed={picked.includes(t)} disabled={step === 'busy'} onClick={() => setPicked(picked.includes(t) ? picked.filter((x) => x !== t) : [...picked, t])}>{t}</button>)}
        </div>
        <div className="dk-row">
          <button type="button" className={`dk-btn ${ready ? 'dk-quiet' : ''}`} disabled={step === 'busy' || !picked.length} onClick={() => setStep('busy')}>{ready ? 'Try again' : 'Make this change'}</button>
          {ready && <button type="button" className="dk-btn" disabled={step === 'used'} onClick={() => setStep('used')}>{step === 'used' ? 'Photo added' : 'Use this photo'}</button>}
        </div>
        <p className="dk-muted">Works with your own Google Gemini key. Google charges you about ₹3 to ₹5 for each edit, and KeenPlaza adds nothing.</p>
        <Sample>Drawn example, sped up. A real edit can take up to a minute.</Sample>
      </div>
      <div className="dk-card dk-pad dk-stack">
        <div className="kp-ppt-pair">
          <figure><figcaption>Before</figcaption><Photo trade={trade} done={[]} /></figure>
          <figure><figcaption>After</figcaption>{ready ? <Photo trade={trade} done={shown} /> : <div className="kp-ppt-photo kp-ppt-wait">{step === 'busy' ? 'Editing' : 'The edited photo shows here'}</div>}</figure>
        </div>
        <p aria-live="polite">{step === 'used' ? 'Added to your product. The original photo is still there.' : ready ? 'Compare colour, print and shape before you use it. Shoppers must get what they see.' : 'You always see the result first. Your original photo is not changed.'}</p>
      </div>
    </div>
  )
}
