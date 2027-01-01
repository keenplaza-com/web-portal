import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

/** False while the build renders pages without a browser. */
export const useMedia = (query: string) =>
  useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(query)
      m.addEventListener('change', cb)
      return () => m.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false
  )

/**
 * Walks a demo through `count` steps, `ms` each, then starts again. Runs only while the demo is well
 * inside the window and the tab is open. It stops for good once the visitor takes over (`stop`), and with
 * reduced motion it never starts.
 */
export function useSteps(count: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useMedia('(prefers-reduced-motion: reduce)')
  const [on, setOn] = useState(false)
  const [taken, setTaken] = useState(false)
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (!ref.current) return
    let seen = false
    const f = () => setOn(seen && !document.hidden)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; f() }, { rootMargin: '-25% 0px' })
    io.observe(ref.current)
    document.addEventListener('visibilitychange', f)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', f)
    }
  }, [])
  useEffect(() => {
    if (!on || taken || still) return
    const t = setTimeout(() => setStep((s) => (s + 1) % count), ms)
    return () => clearTimeout(t)
  }, [on, taken, still, step, count, ms])
  return { ref, step, setStep, stop: () => setTaken(true), playing: !taken && !still }
}
