import { useRef } from 'react'
import styled from 'styled-components'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../styles/theme'

const Veil = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ $color }) => `linear-gradient(var(--${$color}) 4%, transparent 60%)`};
  pointer-events: none;
  ${reducedMotion} { display: none; }
`

/** Blends a full-screen picture into the WaveEdge above it, then clears once the scene has arrived. */
export default function EntryVeil({ color }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.to(ref.current, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: ref.current.parentElement.parentElement, start: 'top 30%', end: 'top top', scrub: true },
      })
    })
  })

  return <Veil ref={ref} $color={color} />
}
