import { useEffect, useRef, useState } from 'react'
import { ProductArt, type Kind, type Tone } from '../Art'
import { useMedia } from '../live/useSteps'
import type { Built, Kit } from './stage'

// The 3D picture at the top of a page. The still is in the page from the start; once the page has painted,
// Three.js loads and the live scene takes over. With reduced motion, no WebGL or a failed load, the still
// simply stays. Stills: public/hero, made by scripts/hero-stills.mjs.

type Info = { load: () => Promise<{ build: (kit: Kit) => Built | Promise<Built> }>; label: string; wide: [number, number]; narrow: [number, number]; loop: number; start: number; steps?: number; art?: [Kind, Tone][] }
// `start` is where in the loop the live scene takes over: the moment the still shows.
const SCENES = {
  store: { load: () => import('./storeScene'), wide: [560, 560], narrow: [360, 350], loop: 10.5, start: 1.9, art: [['lamp', 'sand'], ['dress', 'terracotta'], ['sneaker', 'teal']], label: 'Three example stores, each with its own look, turning on one platform while orders come in' },
  modules: { load: () => import('./modulesScene'), wide: [620, 460], narrow: [360, 280], loop: 9, start: 4.4, label: 'An order passes through six connected parts: online store, payments, stock, orders, customers and reports' },
  trades: { load: () => import('./tradesScene'), wide: [1160, 540], narrow: [360, 380], loop: 30, steps: 6, start: 2.5, label: 'A street with six shops, one for each trade: grocery, fashion, electronics, home, beauty and Ayurvedic' },
  months: { load: () => import('./monthsScene'), wide: [600, 440], narrow: [360, 270], loop: 9, start: 5, label: 'Three calendar pages at ₹0, then month four at ₹2,500' },
  callback: { load: () => import('./callbackScene'), wide: [560, 400], narrow: [360, 270], loop: 9, start: 6.5, label: 'Example: a shop owner asks about selling online and the KeenPlaza team offers to call back' },
  godown: { load: () => import('./godownScene'), wide: [1160, 560], narrow: [360, 380], loop: 30, steps: 6, start: 3, label: 'A godown and a home on one street: a customer orders a kurta on her phone, the godown packs it, and a rider on a scooter calls her and brings it to her door' },
  shops: { load: () => import('./shopsScene'), wide: [1160, 540], narrow: [360, 380], loop: 12, start: 8.4, label: 'A street of online shops, each with its own web address. The last one, Your store, has just opened and its first customer is at the door' }
} satisfies Record<string, Info>
export type SceneName = keyof typeof SCENES

const WIDE = '(min-width: 1024px)'

/** `picked` and `onStep` are for a scene told in steps: the step the visitor chose, and the one now playing. */
export function HeroScene({ name, className = 'mx-auto max-w-[460px] lg:max-w-none', picked, onStep }: { name: SceneName; className?: string; picked?: { n: number }; onStep?: (n: number) => void }) {
  const s: Info = SCENES[name]
  const wide = useMedia(WIDE)
  const still = useMedia('(prefers-reduced-motion: reduce)')
  const [on, setOn] = useState(false)
  return (
    <div className={`relative w-full ${className}`}>
      <picture className={on && !still ? 'opacity-0' : ''}>
        <source media={WIDE} srcSet={`/hero/${name}-wide.webp`} width={s.wide[0]} height={s.wide[1]} />
        <img src={`/hero/${name}-narrow.webp`} alt={s.label} width={s.narrow[0]} height={s.narrow[1]} className="block h-auto w-full" />
      </picture>
      {still ? null : <Live key={`${name} ${wide}`} s={s} wide={wide} on={on} setOn={setOn} picked={picked} onStep={onStep} />}
    </div>
  )
}

function Live({ s, wide, on, setOn, picked, onStep }: { s: Info; wide: boolean; on: boolean; setOn: (v: boolean) => void; picked?: { n: number }; onStep?: (n: number) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const art = useRef<HTMLSpanElement>(null)
  const stage = useRef<{ go(n: number): void; destroy(): void } | null>(null)
  const now = useRef({ picked, onStep })
  useEffect(() => { now.current = { picked, onStep } })
  useEffect(() => { if (picked) stage.current?.go(picked.n) }, [picked])
  useEffect(() => {
    const stop = new AbortController()
    const load = async () => {
      try {
        const [{ createStage }, { build }] = await Promise.all([import('./stage'), s.load()])
        if (stop.signal.aborted || !canvas.current || !art.current) return
        const svgs = Array.from(art.current.children).map((x) => new XMLSerializer().serializeToString(x))
        const made = await createStage(canvas.current, build, { size: wide ? s.wide : s.narrow, wide, start: s.start, loop: s.loop, art: svgs, signal: stop.signal, onLost: () => setOn(false), steps: s.steps, onStep: (n) => now.current.onStep?.(n) })
        if (stop.signal.aborted) return made.destroy()
        stage.current = made
        if (now.current.picked) made.go(now.current.picked.n)
        setOn(true)
      } catch (e) {
        if (!stop.signal.aborted) console.warn('3D scene unavailable, showing the still picture', e)
      }
    }
    // after first paint, when the browser has a free moment (Safari has no requestIdleCallback), and only
    // once the picture is nearly in view
    const idle = 'requestIdleCallback' in window
    let id = 0
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      near.disconnect()
      id = idle ? requestIdleCallback(load, { timeout: 2000 }) : window.setTimeout(load, 300)
    }, { rootMargin: '500px' })
    near.observe(canvas.current!)
    return () => {
      near.disconnect()
      if (idle) cancelIdleCallback(id)
      else clearTimeout(id)
      stop.abort()
      stage.current?.destroy()
      stage.current = null
      setOn(false)
    }
  }, [s, wide, setOn])
  return (
    <>
      <span ref={art} hidden>
        {s.art?.map(([kind, tone], i) => <ProductArt key={i} kind={kind} tone={tone} size={480} />)}
      </span>
      <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 h-full w-full ${on ? '' : 'opacity-0'}`} />
    </>
  )
}
