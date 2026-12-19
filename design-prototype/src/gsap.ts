import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

// Fonts change line breaks after first paint; re-measure every trigger once they are in.
if (typeof document !== 'undefined' && document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh())

/**
 * Runs `build` inside a scoped gsap.matchMedia. Nothing is built when the visitor prefers reduced
 * motion, so every section then simply renders in its final, readable state.
 * `desktop` is true from 900px up: pinned and horizontal scenes only run there.
 */
/** A ref for a section root. Restyle 2026-12-19: the site has no scroll-built motion, so sections
 * render in their final state; this stays only so section markup keeps its ref. */
export function useScrollScene<T extends HTMLElement>() {
  return useRef<T>(null)
}

let lenis: Lenis | null = null

/**
 * Lenis smoothing for mouse wheels only: touch, keyboard and reduced-motion keep native scrolling.
 * It runs on GSAP's ticker so ScrollTrigger never reads a stale position. `anchors` stays off:
 * the hash router's `#/page` links are routes, not in-page anchors.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const l = new Lenis({ lerp: 0.12 })
    lenis = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      l.destroy()
      lenis = null
    }
  }, [])
}

/** Jump to the top on a route change, cancelling any smooth scroll still in flight. */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
