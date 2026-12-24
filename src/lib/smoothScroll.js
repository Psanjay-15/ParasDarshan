/** Lenis smooth scrolling, driven by GSAP's ticker so scroll and animation share one clock. */
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap'

let lenis = null
let locks = 0

export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {}

  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 })
  if (locks) lenis.stop()

  const raf = (time) => lenis.raf(time * 1000)
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(raf)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(raf)
    lenis.destroy()
    lenis = null
  }
}

/** Locks nest: the page scrolls again only when every lock is released. */
export function lockScroll() {
  locks += 1
  if (lenis) lenis.stop()
  else document.documentElement.style.overflow = 'hidden'
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1)
  if (locks) return
  document.documentElement.style.overflow = ''
  lenis?.start()
}

export function jumpTo(target) {
  if (lenis) lenis.scrollTo(target, { immediate: true, force: true })
  else if (typeof target === 'number') window.scrollTo(0, target)
  else target.scrollIntoView()
  ScrollTrigger.update()
}

export function glideTo(target) {
  if (lenis) lenis.scrollTo(target, { duration: 1.2 })
  else jumpTo(target)
}
