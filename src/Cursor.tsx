import { useEffect, useRef } from 'react'
import { useMedia } from './live/useSteps'

// The website's own pointer: an ink arrow that turns violet over anything clickable. The arrow is a CSS
// cursor, so the system draws it with no delay; only the soft ring behind it is animated. Text fields keep
// the normal text cursor, touch screens get nothing, and every rule has a fallback.
const arrow = (fill: string) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='28' height='30' viewBox='0 0 24 26'><path d='M3 2.5 20.5 10.8 12.6 13.3 9 21.5Z' fill='${fill}' stroke='#fff' stroke-width='1.8' stroke-linejoin='round'/></svg>`)}") 3 3`
const CLICKABLE = 'a,button,label,[role=button],summary'
const CSS = `@media (hover:hover) and (pointer:fine){#root,#root *{cursor:${arrow('#000')},auto}#root :is(${CLICKABLE}),#root :is(${CLICKABLE}) *{cursor:${arrow('#5B3DF5')},pointer}#root :is(input,textarea){cursor:text}#root :disabled,#root :disabled *{cursor:not-allowed}}`

export function Cursor() {
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const still = useMedia('(prefers-reduced-motion: reduce)')
  return (
    <>
      <style>{CSS}</style>
      {fine && !still ? <Ring /> : null}
    </>
  )
}

function Ring() {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current!
    let x = 0, y = 0, tx = 0, ty = 0, size = 0.7, want = 0.7, over = false, down = false, shown = false, raf = 0, last = 0
    const frame = (now: number) => {
      const k = 1 - Math.exp(-Math.min(now - last, 50) / 55)
      last = now
      x += (tx - x) * k
      y += (ty - y) * k
      size += (want - size) * k
      el.style.transform = `translate(${x}px,${y}px) scale(${size})`
      // rests as soon as it has caught up
      raf = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(want - size) * 40 > 0.1 ? requestAnimationFrame(frame) : 0
    }
    const wake = () => {
      want = (over ? 1.25 : 0.7) * (down ? 0.75 : 1)
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
    }
    const show = (v: boolean) => {
      shown = v
      el.style.opacity = v ? (over ? '1' : '0.55') : '0'
    }
    const move = (e: PointerEvent) => {
      const t = e.target instanceof Element ? e.target : null
      if (e.pointerType !== 'mouse' || t?.closest('input,textarea,select')) return show(false)
      tx = e.clientX
      ty = e.clientY
      if (!shown) { x = tx; y = ty }
      over = !!t?.closest(CLICKABLE)
      show(true)
      wake()
    }
    const press = (e: PointerEvent) => { down = e.type === 'pointerdown'; wake() }
    const out = () => show(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', press)
    window.addEventListener('pointerup', press)
    document.documentElement.addEventListener('pointerleave', out)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointerup', press)
      document.documentElement.removeEventListener('pointerleave', out)
    }
  }, [])
  return <span ref={ref} aria-hidden="true" className="pointer-events-none fixed -top-5 -left-5 z-[90] size-10 rounded-full border-[1.5px] border-brand-500 bg-brand-500/10 opacity-0 transition-opacity duration-150" />
}
