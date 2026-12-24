import { useRef } from 'react'
import styled from 'styled-components'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { reducedMotion } from '../../styles/theme'

const Svg = styled.svg`
  position: absolute;
  left: 0;
  bottom: calc(100% - 2px);
  z-index: 1;
  width: 100%;
  height: clamp(44px, 10vw, 170px);
  transform-origin: 50% 100%;
  color: ${({ $color }) => `var(--${$color})`};
  pointer-events: none;
  ${reducedMotion} { transform: scaleY(0.35); }
`

/** Top edge of a section, cut in the curve of the Mandor wave. It flattens as the section rises over the last one. */
export default function WaveEdge({ color }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        ref.current,
        { scaleY: 1 },
        {
          scaleY: 0,
          ease: 'none',
          scrollTrigger: { trigger: ref.current.parentElement, start: 'top bottom', end: 'top top', scrub: true },
        },
      )
    })
  })

  return (
    <Svg ref={ref} $color={color} viewBox="0 0 260 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 2 C30 2 56 8 82 22 C104 34 118 38 130 38 C142 38 156 34 178 22 C204 8 230 2 260 2 V40 H0 Z"
      />
    </Svg>
  )
}
