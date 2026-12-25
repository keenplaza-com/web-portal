import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// One place that registers GSAP's plugins and owns the page-wide smooth scroll.
gsap.registerPlugin(ScrollTrigger, SplitText)

export { gsap, ScrollTrigger, SplitText }

/** gsap.matchMedia conditions every scroll effect branches on. */
export const MQ = {
  desktop: '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 900px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)'
}

/**
 * Lenis smoothing for mouse wheels only: touch devices, keyboards and reduced-motion keep native
 * scrolling. Lenis runs on GSAP's ticker so ScrollTrigger never reads a stale position.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const lenis = new Lenis({ lerp: 0.12, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  }, [])
}
