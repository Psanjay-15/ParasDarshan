import { useRef } from 'react'
import styled from 'styled-components'
import { gsap, MOTION_OK, SplitText, useGSAP } from '../../lib/gsap'

const Heading = styled.h2`
  font-size: clamp(2rem, 4.4vw, 4.25rem);
  max-width: ${({ $width = '15em' }) => $width};
`

/** Heading whose lines rise into place the first time it enters the screen. */
export default function SplitHeading({ children, as = 'h2', width, className }) {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        aria: 'none',
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: 'power3.out',
            stagger: 0.09,
            scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
          }),
      })
      return () => split.revert()
    })
  }, { scope: ref })

  return (
    <Heading ref={ref} as={as} $width={width} className={className}>
      {children}
    </Heading>
  )
}
