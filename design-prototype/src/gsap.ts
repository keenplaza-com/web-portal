import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

// Fonts change line breaks after first paint; re-measure every trigger once they are in.
if (typeof document !== 'undefined' && document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh())

/**
 * Runs `build` inside a scoped gsap.matchMedia. Nothing is built when the visitor prefers reduced
 * motion, so every section then simply renders in its final, readable state.
 * `desktop` is true from 900px up: pinned and horizontal scenes only run there.
 */
export function useScrollScene<T extends HTMLElement>(build: (o: { desktop: boolean }) => void) {
  const ref = useRef<T>(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref.current!)
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 900px)' }, (ctx) => {
      const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean }
      if (!motion) return
      build({ desktop })
    })
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return ref
}
