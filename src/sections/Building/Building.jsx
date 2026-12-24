import { useRef, useState } from 'react'
import EntryVeil from '../../components/motion/EntryVeil'
import WaveEdge from '../../components/motion/WaveEdge'
import SplitHeading from '../../components/motion/SplitHeading'
import FactList from '../../components/ui/FactList'
import Picture from '../../components/ui/Picture'
import { Caption, Columns, Lead, Section, Wrap } from '../../components/ui/Section'
import SkyVideo from '../../components/ui/SkyVideo'
import { buildingFacts, levels } from '../../data/project'
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { glideTo } from '../../lib/smoothScroll'
import { bandAt, toClipPath, toSvgPoints, TOWER } from '../../lib/towerBand'
import { Copy, Impression, Levels, Night, Shade, Slide, Slides, Stage, Tower, Track } from './Building.styles'

const FIRST_BAND = bandAt(0)
/** Middle of each level, as a share of the tower's height from the top. Same order as `levels`. */
const LEVEL_CENTRES = [0.955, 0.84, 0.72, 0.45, 0.18]
const SIZES = '(min-width: 900px) 50vw, 118vw'

/** Climb the tower: each scroll step lights the next group of floors. */
export default function Building() {
  const track = useRef(null)
  const tower = useRef(null)
  const lit = useRef(null)
  const outline = useRef(null)
  const [active, setActive] = useState(0)

  useGSAP(() => {
    const reduced = prefersReducedMotion()
    const band = { level: 0 }
    let current = 0

    const drawBand = () => {
      const points = bandAt(band.level)
      lit.current.style.clipPath = toClipPath(points)
      outline.current.setAttribute('points', toSvgPoints(points))
    }

    ScrollTrigger.create({
      trigger: track.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const next = Math.min(levels.length - 1, Math.floor(progress * levels.length))
        if (next === current) return
        current = next
        setActive(next)
        gsap.to(band, { level: next, duration: reduced ? 0 : 0.9, ease: 'power3.inOut', overwrite: true, onUpdate: drawBand })
      },
    })

    // Camera: keep the lit floors in view, without leaving the ground or overshooting the roof.
    const isWide = () => window.innerWidth >= 900
    const cameraY = (index) => () => {
      const screen = window.innerHeight
      const height = tower.current.offsetHeight
      const lowest = screen * (isWide() ? 0.94 : 0.57) - height
      const highest = screen * (isWide() ? 0.14 : 0.1)
      return gsap.utils.clamp(lowest, highest, screen * (isWide() ? 0.55 : 0.32) - LEVEL_CENTRES[index] * height)
    }
    const camera = gsap.timeline({
      defaults: { ease: 'sine.inOut', duration: 1 },
      scrollTrigger: { trigger: track.current, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
    })
    gsap.set(tower.current, { y: cameraY(0) })
    levels.slice(1).forEach((_, index) => {
      camera.fromTo(tower.current, { y: cameraY(index) }, { y: cameraY(index + 1), immediateRender: false }, index + 0.5)
    })
    camera.to({}, { duration: 0.5 })
  }, { scope: track })

  const climbTo = (index) => {
    const { offsetTop, offsetHeight } = track.current
    const distance = offsetHeight - window.innerHeight
    glideTo(offsetTop + distance * ((index + 0.5) / levels.length))
  }

  return (
    <>
      <Track ref={track} id="building" aria-label="The building">
        <WaveEdge color="navy" />
        <Stage>
          <Night><SkyVideo variant="night" /></Night>
          <Tower ref={tower}>
            <Picture name="tower-cutout" sizes={SIZES} />
            <Picture ref={lit} name="tower-cutout" alt="" sizes={SIZES} style={{ clipPath: toClipPath(FIRST_BAND) }} />
            <svg viewBox={`0 0 ${TOWER.width} ${TOWER.height}`} aria-hidden="true">
              <polygon ref={outline} points={toSvgPoints(FIRST_BAND)} />
            </svg>
          </Tower>
          <Shade />
          <Copy>
            <h2>Every level, with purpose</h2>
            <Slides>
              {levels.map(({ floor, title, text }, index) => (
                <Slide key={floor} $active={index === active} $passed={index < active}>
                  <p className="floor">{floor}</p>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </Slide>
              ))}
            </Slides>
            <Levels aria-label="Building levels, ground up">
              {levels.map(({ floor }, index) => (
                <li key={floor}>
                  <button type="button" aria-current={index === active ? 'step' : undefined} onClick={() => climbTo(index)}>
                    {floor}
                  </button>
                </li>
              ))}
            </Levels>
          </Copy>
          <Impression>Artist’s impression</Impression>
          <EntryVeil color="navy" />
        </Stage>
      </Track>
      <Section $ground="navy" aria-label="Building dimensions">
        <Wrap>
          <Columns $columns="1fr 1.2fr">
            <div>
              <SplitHeading width="11em">Only a few homes on each floor</SplitHeading>
              <Lead style={{ marginTop: 22 }}>
                Homes start on the 7th floor, lifted above the street and the parking. Wing A has 3 homes per floor and
                Wing B has 4, so each floor is shared by only a few homes.
              </Lead>
            </div>
            <div>
              <FactList items={buildingFacts} cols={2} base={2} />
              <Caption style={{ marginTop: 14 }}>
                Separate lifts serve the commercial floors. One residential staircase.
              </Caption>
            </div>
          </Columns>
        </Wrap>
      </Section>
    </>
  )
}
