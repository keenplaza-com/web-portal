import { useState } from 'react'
import { HeroScene } from '../hero/HeroScene'
import { SKY } from './TradesLive'
import { useMedia } from './useSteps'

// Home: one online order from start to finish, beside the 3D scene in hero/godownScene.ts. Only what the product
// does: the order, the count and "delivered" are there when a screen is next opened or looked at.
// KeenPlaza has no delivery OTP of its own: it is the courier's, and the words must keep saying so.
export const STEPS = [
  { title: 'She orders from home', text: 'Your store shows the kurta in her size, in stock. She pays on her phone.' },
  { title: 'The order reaches you', text: 'It is in your KeenPlaza admin, already paid, and your stock drops from 12 to 11. She gets a WhatsApp message that it is confirmed.' },
  { title: 'Your godown packs it', text: 'Your team member packs the kurta and marks it packed. The rider collects it.' },
  { title: 'The rider sets off', text: 'The parcel goes in his box, and WhatsApp tells her it is out for delivery.' },
  { title: 'He calls her first', text: 'Her number is on the order, so he rings before he reaches.' },
  { title: 'It reaches her door', text: 'She tells him the courier’s OTP, takes the parcel, and WhatsApp says Delivered.' }
]

export function GodownLive() {
  const still = useMedia('(prefers-reduced-motion: reduce)')
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<{ n: number }>()
  return (
    <div className="mt-8">
      <HeroScene name="godown" picked={picked} onStep={setStep} className={`overflow-hidden rounded-[24px] ${SKY}`} />
      <h2 className="kp-heading m-0 mt-7 text-[clamp(26px,2.6vw,36px)] leading-tight">One order, from her phone to her door.</h2>
      <ol className="m-0 mt-5 grid list-none gap-1 p-0 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-7 xl:grid-cols-6">
        {STEPS.map((s, i) => {
          const on = still || i === step
          const body = (
            <>
              <span aria-hidden="true" className={`block h-1 rounded-full transition-colors duration-300 motion-reduce:transition-none max-lg:hidden ${on ? 'bg-brand-500' : 'bg-line-strong'}`} />
              <b className={`block text-[17px] lg:mt-4 ${on ? 'text-fg' : 'text-fg-muted'}`}>{s.title}</b>
              <span className="mt-1 block text-[15px] leading-relaxed text-fg-muted">{s.text}</span>
            </>
          )
          const look = `flex h-full flex-col items-stretch justify-start w-full border-0 bg-transparent p-0 text-left max-lg:border-l-[3px] max-lg:py-2 max-lg:pl-4 ${on ? 'max-lg:border-brand-500' : 'max-lg:border-line-strong'}`
          return (
            <li key={s.title}>
              {still ? <div className={look}>{body}</div> : (
                <button type="button" aria-current={on ? 'step' : undefined} onClick={() => { setStep(i); setPicked({ n: i }) }} className={`${look} border-solid`}>
                  {body}
                </button>
              )}
            </li>
          )
        })}
      </ol>
      <p className="mt-6 mb-0 text-[15px] text-fg-muted">The WhatsApp order updates are sent through KeenVector. Each person gets their own login. Tell us who, and we add them for you.</p>
    </div>
  )
}
