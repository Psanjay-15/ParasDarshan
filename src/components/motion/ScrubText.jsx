import { useRef } from 'react'
import { gsap, MOTION_OK, SplitText, useGSAP } from '../../lib/gsap'

/** Paragraph that inks in word by word as the reader scrolls through it. */
export default function ScrubText({ children, className }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, { type: 'words', aria: 'none' })
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: 'top 82%', end: 'bottom 50%', scrub: true },
        },
      )
      return () => split.revert()
    })
  }, { scope: ref })

  return <p ref={ref} className={className}>{children}</p>
}
