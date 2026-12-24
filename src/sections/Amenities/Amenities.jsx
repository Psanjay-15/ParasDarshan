import { useRef } from 'react'
import styled from 'styled-components'
import EntryVeil from '../../components/motion/EntryVeil'
import WaveEdge from '../../components/motion/WaveEdge'
import Picture from '../../components/ui/Picture'
import { amenities } from '../../data/project'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { reducedMotion, up } from '../../styles/theme'

const Track = styled.section`
  position: relative;
  height: 360svh;
  color: var(--warm);
  background: var(--navy);
  ${reducedMotion} { height: auto; }
`

const Stage = styled.div`
  position: sticky;
  top: 0;
  height: 100svh;
  min-height: 560px;
  overflow: clip;
  ${reducedMotion} { position: relative; height: auto; padding: var(--section) 0; }
`

const Roof = styled.div`
  position: absolute;
  inset: 0;
  will-change: transform;

  img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
`

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, var(--navy) 18%, rgba(11, 22, 38, 0.78) 55%, rgba(11, 22, 38, 0.35) 100%);

  ${up.md} { background: linear-gradient(90deg, var(--navy) 8%, rgba(11, 22, 38, 0.86) 40%, rgba(11, 22, 38, 0.12) 78%); }
`

const Copy = styled.div`
  position: absolute;
  inset: 96px var(--gutter) auto;

  h2 { font-size: clamp(1.25rem, 2vw, 1.75rem); color: var(--rose-2); }
  p { max-width: 25em; margin-top: 10px; color: var(--warm-soft); }

  ${up.md} { inset: 11svh auto auto var(--gutter); }
  ${reducedMotion} { position: relative; inset: 0; padding-inline: var(--gutter); }
`

/** A window onto the rolling list; names fade out at both ends. */
const Roll = styled.div`
  position: absolute;
  left: var(--gutter);
  right: var(--gutter);
  bottom: 6svh;
  height: 54svh;
  overflow: clip;
  mask-image: linear-gradient(transparent, #000 26%, #000 74%, transparent);

  ul { position: absolute; top: 50%; }
  li {
    font-family: var(--caps);
    font-size: clamp(1.5rem, 5.4vw, 5rem);
    line-height: 1.4;
    white-space: nowrap;
    transform-origin: 0 50%;
  }

  ${reducedMotion} {
    position: relative;
    inset: 0;
    height: auto;
    padding: 32px var(--gutter);
    mask-image: none;
    ul { position: static; }
    li { font-size: 1.5rem; }
  }
`

const Impression = styled.p`
  position: absolute;
  left: var(--gutter);
  bottom: 22px;
  font-size: 0.875rem;
  color: var(--warm-soft);
`

export default function Amenities() {
  const track = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const list = track.current.querySelector('ul')
      const items = [...list.children]
      const last = items.length - 1

      const roll = (progress) => {
        const position = progress * last
        const step = items[0].offsetHeight
        gsap.set(list, { y: -(position + 0.5) * step })
        items.forEach((item, index) => {
          const near = Math.max(0, 1 - Math.abs(index - position))
          item.style.opacity = 0.24 + near * 0.76
          item.style.color = near > 0.5 ? 'var(--rose-1)' : ''
        })
      }

      roll(0)
      ScrollTrigger.create({
        trigger: track.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: ({ progress }) => roll(gsap.utils.clamp(0, 1, (progress - 0.04) / 0.92)),
        onRefresh: ({ progress }) => roll(gsap.utils.clamp(0, 1, (progress - 0.04) / 0.92)),
      })
      gsap.fromTo(
        '[data-roof]',
        { scale: 1.5, xPercent: -8, yPercent: 8 },
        {
          scale: 1.04,
          xPercent: 0,
          yPercent: 0,
          ease: 'none',
          scrollTrigger: { trigger: track.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
        },
      )
    })
  }, { scope: track })

  return (
    <Track ref={track} id="amenities" aria-label="Amenities">
      <WaveEdge color="navy" />
      <Stage>
        <Roof data-roof><Picture name="rooftop" decoding="sync" /></Roof>
        <Shade />
        <Copy>
          <h2>Gardens in the sky</h2>
          <p>
            A rooftop of gardens, decks and lawns, an E-Deck on the 6th floor, and a banquet hall and gymnasium for
            everyday life and celebrations.
          </p>
        </Copy>
        <Roll>
          <ul>
            {amenities.map((name) => <li key={name}>{name}</li>)}
          </ul>
        </Roll>
        <Impression>Artist’s impression</Impression>
        <EntryVeil color="navy" />
      </Stage>
    </Track>
  )
}
