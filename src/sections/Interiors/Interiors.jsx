import { useRef, useState } from 'react'
import SplitHeading from '../../components/motion/SplitHeading'
import CheckList from '../../components/ui/CheckList'
import Picture from '../../components/ui/Picture'
import { Columns, Section, Wrap } from '../../components/ui/Section'
import { livingHotspots, specifications } from '../../data/project'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { Disclaimer, Dot, Note, Notes, Room, Shade, Stage, Track, View } from './Interiors.styles'

const OPEN_AT = 0.36 // share of the scroll spent opening the picture to full screen

export default function Interiors() {
  const track = useRef(null)
  const [active, setActive] = useState(-1)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: track.current, start: 'top 70%', end: 'bottom bottom', scrub: true },
        })
        .fromTo('[data-stage]', { clipPath: 'inset(6% 14% 22% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: OPEN_AT })
        .fromTo('[data-room]', { scale: 1.28 }, { scale: 1, duration: 1 }, 0)
    })
    ScrollTrigger.create({
      trigger: track.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const step = (progress - 0.2) / 0.8
        setActive(step < 0 ? -1 : Math.min(livingHotspots.length - 1, Math.floor(step * livingHotspots.length)))
      },
    })
  }, { scope: track })

  return (
    <>
      <Section $ground="cream" aria-label="Specifications" style={{ paddingBottom: 'clamp(48px, 6vw, 88px)' }}>
        <Wrap>
          <Columns>
            <SplitHeading width="9em">The essentials, done well</SplitHeading>
            <CheckList items={specifications} />
          </Columns>
        </Wrap>
      </Section>
      <Track ref={track}>
        <Stage data-stage>
          <View>
            <Room>
              <div data-room style={{ willChange: 'transform' }}>
                <Picture name="living" decoding="sync" />
              </div>
            </Room>
            <Shade />
            <Room style={{ pointerEvents: 'none' }}>
              {livingHotspots.map(({ x, y, title }, index) => (
                <Dot
                  key={title}
                  type="button"
                  aria-label={title}
                  aria-pressed={index === active}
                  $active={index === active}
                  $shown={active >= 0}
                  style={{ left: `${x}%`, top: `${y}%`, pointerEvents: 'auto' }}
                  onClick={() => setActive(index)}
                />
              ))}
            </Room>
          </View>
          <Notes aria-live="polite">
            {livingHotspots.map(({ title, text }, index) => (
              <Note key={title} $active={index === active}>
                <h3>{title}</h3>
                <p>{text}</p>
              </Note>
            ))}
          </Notes>
          <Disclaimer>
            Artist’s impression. Furniture, décor and false ceiling are for illustration and not provided.
          </Disclaimer>
        </Stage>
      </Track>
    </>
  )
}
