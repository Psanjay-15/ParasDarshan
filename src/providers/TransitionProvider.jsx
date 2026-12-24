import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import WaveCurtain from '../components/motion/WaveCurtain'
import { TransitionContext } from '../hooks/useTransition'
import { gsap, prefersReducedMotion, ScrollTrigger } from '../lib/gsap'
import { heroReady } from '../lib/preload'
import { glideTo, jumpTo, lockScroll, unlockScroll } from '../lib/smoothScroll'

const OFFSCREEN = 118 // percent: one screen plus the wave edge

function drawMark(root) {
  return gsap.fromTo(
    root.querySelectorAll('[data-band]'),
    { clipPath: 'inset(0% 100% 0% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power2.inOut', stagger: 0.12 },
  )
}

/** Bands sweep up from below, one after another. */
function cover(root) {
  gsap.set(root, { autoAlpha: 1 })
  gsap.set(root.querySelector('[data-mark]'), { autoAlpha: 1, y: 0 })
  gsap.set(root.querySelectorAll('[data-band]'), { clipPath: 'inset(0% 100% 0% 0%)' })
  return gsap
    .timeline()
    .fromTo(
      root.querySelectorAll('[data-curtain]'),
      { yPercent: OFFSCREEN },
      { yPercent: 0, duration: 0.75, ease: 'power3.inOut', stagger: 0.08 },
    )
    .add(drawMark(root).timeScale(1.6), 0.5)
}

/** Bands leave through the top in reverse order, so each colour shows once more. */
function uncover(root) {
  return gsap
    .timeline()
    .to(root.querySelector('[data-mark]'), { autoAlpha: 0, y: -40, duration: 0.4, ease: 'power2.in' })
    .to(
      root.querySelectorAll('[data-curtain]'),
      { yPercent: -OFFSCREEN, duration: 0.95, ease: 'power3.inOut', stagger: { each: 0.09, from: 'end' } },
      '-=0.15',
    )
    .set(root, { autoAlpha: 0 })
}

function settleOn(id) {
  const section = document.getElementById(id)
  if (!section) return
  jumpTo(id === 'top' ? 0 : section)
  section.setAttribute('tabindex', '-1')
  section.focus({ preventScroll: true })
}

export default function TransitionProvider({ children }) {
  const curtain = useRef(null)
  const busy = useRef(true)
  const [isReady, setIsReady] = useState(false)

  // Preloader: hold the curtain until the hero can be shown, then open it.
  useEffect(() => {
    let cancelled = false
    const root = curtain.current
    const reduced = prefersReducedMotion()
    const mark = reduced ? null : drawMark(root)
    window.history.scrollRestoration = 'manual'
    lockScroll()

    heroReady().then(() => {
      if (cancelled) return
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      const target = window.location.hash.slice(1)
      if (target) settleOn(target)
      setIsReady(true)
      if (reduced) gsap.set(root, { autoAlpha: 0 })
      else uncover(root)
      busy.current = false
      unlockScroll()
    })

    return () => {
      cancelled = true
      mark?.revert()
      if (busy.current) unlockScroll()
    }
  }, [])

  const goTo = useCallback((id) => {
    const section = document.getElementById(id)
    if (!section || busy.current) return
    window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`)

    if (prefersReducedMotion()) {
      settleOn(id)
      return
    }
    // Nearby: glide. Far away: sweep the wave across instead of rushing past every section.
    if (Math.abs(section.getBoundingClientRect().top) < window.innerHeight * 1.4) {
      glideTo(section)
      return
    }
    busy.current = true
    lockScroll()
    cover(curtain.current).eventCallback('onComplete', () => {
      settleOn(id)
      unlockScroll()
      busy.current = false
      uncover(curtain.current)
    })
  }, [])

  const value = useMemo(() => ({ isReady, goTo }), [isReady, goTo])

  return (
    <TransitionContext value={value}>
      {children}
      <WaveCurtain ref={curtain} />
    </TransitionContext>
  )
}
