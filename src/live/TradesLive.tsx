import { useState } from 'react'
import { USE_CASES } from '../content'
import { HeroScene } from '../hero/HeroScene'
import { useMedia } from './useSteps'

// Use cases: the street in hero/tradesScene.ts and a button for each shop on it. The view walks by itself until the
// visitor picks a shop, then stays there. With reduced motion there is no walk, so the buttons lead to the text below.
export const SKY = 'bg-linear-to-b from-[#9DBBE3] to-[#F6E4D2]'

export function TradesLive() {
  const still = useMedia('(prefers-reduced-motion: reduce)')
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<{ n: number }>()
  return (
    <div className="mt-8">
      <HeroScene name="trades" picked={picked} onStep={setStep} className={`overflow-hidden rounded-[24px] ${SKY}`} />
      <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-x-5 gap-y-1 p-0 sm:grid-cols-3 lg:grid-cols-6">
        {USE_CASES.map((u, i) => {
          const on = !still && i === step
          const look = `block w-full border-0 border-t-4 border-solid bg-transparent px-0 py-3 text-left text-[17px] font-semibold no-underline transition-colors duration-300 motion-reduce:transition-none ${on ? 'border-brand-500 text-fg' : 'border-line-strong text-fg-muted hover:text-fg'}`
          return (
            <li key={u.id}>
              {still ? <a href={`#${u.id}`} className={look}>{u.label}</a> : (
                <button type="button" aria-pressed={on} onClick={() => { setStep(i); setPicked({ n: i }) }} className={look}>{u.label}</button>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
