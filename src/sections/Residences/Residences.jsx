import { useRef, useState } from 'react'
import styled from 'styled-components'
import SplitHeading from '../../components/motion/SplitHeading'
import WaveEdge from '../../components/motion/WaveEdge'
import Button from '../../components/ui/Button'
import FactList from '../../components/ui/FactList'
import { Columns, Lead, Section, Wrap } from '../../components/ui/Section'
import { EOI_NOTE, paymentFacts, residences } from '../../data/project'
import { useChat } from '../../hooks/useChat'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { glideTo } from '../../lib/smoothScroll'
import { hover, up } from '../../styles/theme'
import AreaFigure from './AreaFigure'

/** Scroll share at which the first home starts to give way, and at which the last one is complete. */
const START = 0.06
const END = 0.86
const LAST = residences.length - 1

/** The section is held only where the whole list fits on the screen; elsewhere a tap selects a home. */
const HELD = `${MOTION_OK} and (min-height: 540px)`
const notHeld = `@media (prefers-reduced-motion: reduce), (max-height: 539.98px)`

/** Scroll progress to a position in the list. Each home rests for a moment before the next one grows. */
const positionAt = (progress) => {
  const position = gsap.utils.clamp(0, LAST, ((progress - START) / (END - START)) * LAST)
  const index = Math.floor(position)
  const step = gsap.utils.clamp(0, 1, (position - index - 0.2) / 0.6)
  return index + step * step * (3 - 2 * step)
}

const Track = styled.div`
  position: relative;
  margin-top: clamp(48px, 6vw, 96px);
`

/** Stays on screen while the scroll goes through the homes. If it is taller than the screen, the rest follows after. */
const Stage = styled.div`
  position: sticky;
  top: clamp(16px, 100svh - 680px, 84px);
  display: grid;
  gap: 18px;
  grid-template-areas: 'figure' 'homes' 'note' 'facts';

  > .figure { grid-area: figure; }
  > .homes { grid-area: homes; }
  > .note { grid-area: note; }
  > .facts { grid-area: facts; }

  ${up.md} {
    top: max(24px, 50svh - 360px);
    grid-template-columns: 1.5fr 1fr;
    gap: 26px clamp(40px, 7vw, 120px);
    grid-template-areas: 'homes figure' 'note facts';
  }
  ${notHeld} { position: static; }
`

/** The scroll distance: three steps, and a pause on the full area before the page moves on. */
const Distance = styled.div`
  height: 230svh;
  ${notHeld} { display: none; }
`

const Homes = styled.ul`
  li { border-top: 1px solid var(--line-light); }
  li:last-child { border-bottom: 1px solid var(--line-light); }
`

const Home = styled.button`
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 20px;
  align-items: baseline;
  width: 100%;
  padding: 9px 0;
  text-align: left;
  transition: padding 0.6s var(--ease);

  &::before {
    content: '';
    position: absolute;
    inset: -1px 0 auto;
    height: 2px;
    background: var(--rose-3);
    transform: scaleX(${({ $active }) => ($active ? 1 : 0)});
    transform-origin: left;
    transition: transform 0.7s var(--ease);
  }

  .name, .price { opacity: ${({ $active }) => ($active ? 1 : 0.7)}; }
  .name { font-family: var(--caps); font-size: clamp(1.625rem, 3.3vw, 3.125rem); line-height: 1.2; transform-origin: 0 60%; transition: transform 0.6s var(--ease), opacity 0.6s var(--ease); }
  .price { font-family: var(--caps); transition: opacity 0.6s var(--ease); font-size: clamp(1.0625rem, 1.7vw, 1.625rem); white-space: nowrap; }
  .area { grid-column: 1 / -1; color: var(--ink-soft); }

  ${up.md} {
    padding: clamp(18px, 2.9svh, 26px) 0;
    ${({ $active }) => $active && 'padding-left: 28px;'}
    .name { transform: scale(${({ $active }) => ($active ? 1.12 : 1)}); }
  }
  ${hover} { &:hover::before { transform: scaleX(1); } }
`

const PriceHead = styled.p`
  padding-bottom: 8px;
  text-align: right;
  font-size: 0.9375rem;
  color: var(--ink-soft);
`

const Note = styled.p`
  max-width: 62ch;
  font-size: 1rem;
  color: var(--ink-soft);
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 40px;
`

export default function Residences() {
  const root = useRef(null)
  const track = useRef(null)
  const figure = useRef(null)
  const [active, setActive] = useState(0)
  const chat = useChat()

  useGSAP(() => {
    const media = gsap.matchMedia()

    media.add(MOTION_OK, () => {
      gsap.from('[data-homes] li', {
        autoAlpha: 0,
        y: 48,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '[data-homes]', start: 'top 80%', once: true },
      })
    })

    media.add(HELD, () => {
      // The scroll walks through the homes, and the square grows with it.
      const stage = track.current.firstElementChild
      let position = 0
      const follow = ({ progress }) => {
        position = positionAt(progress)
        figure.current.grow(position)
        setActive(Math.round(position))
      }
      ScrollTrigger.create({
        trigger: track.current,
        start: () => `top ${parseFloat(getComputedStyle(stage).top)}px`,
        end: () => `+=${track.current.offsetHeight - stage.offsetHeight}`,
        invalidateOnRefresh: true,
        onUpdate: follow,
        onRefresh: follow,
      })
      // Turned to a short screen halfway through a step: settle on the selected home.
      return () => figure.current?.grow(Math.round(position))
    })
  }, { scope: root })

  /** A tap goes to that home's place in the scroll; where the section is not held it simply selects it. */
  const show = (index) => {
    if (!window.matchMedia(HELD).matches) {
      setActive(index)
      figure.current.grow(index)
      return
    }
    const stage = track.current.firstElementChild
    const top = track.current.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top)
    const distance = track.current.offsetHeight - stage.offsetHeight
    glideTo(top + distance * (START + (END - START) * (index / LAST)))
  }

  return (
    <Section ref={root} id="residences" $ground="paper" aria-label="Residences and prices">
      <WaveEdge color="paper" />
      <Wrap>
        <Columns $columns="1.3fr 1fr" $align="end">
          <SplitHeading>Homes for every chapter</SplitHeading>
          <Lead>
            Thoughtfully planned 1, 2 and 3 BHK homes, and 2+2 Jodi residences for larger families. Each home has a
            balcony of about 40 sq ft.
          </Lead>
        </Columns>
        <Track ref={track}>
          <Stage>
            <div className="homes">
              <PriceHead>Approx. EOI value, starting from*</PriceHead>
              <Homes data-homes>
                {residences.map(({ id, name, note, areaLabel, price }, index) => (
                  <li key={id}>
                    <Home type="button" $active={index === active} aria-pressed={index === active} onClick={() => show(index)}>
                      <span className="name">{name}</span>
                      <span className="price">{price}</span>
                      <span className="area">{areaLabel}{note && `. ${note}`}</span>
                    </Home>
                  </li>
                ))}
              </Homes>
            </div>
            <div className="figure"><AreaFigure ref={figure} home={residences[active]} /></div>
            <Note className="note">{EOI_NOTE}</Note>
            <FactList className="facts" items={paymentFacts} cols={2} />
          </Stage>
          <Distance aria-hidden="true" />
        </Track>
        <Actions>
          <Button type="button" $look="dark" onClick={chat.open}>Request floor plans</Button>
          <Button type="button" $look="dark" onClick={chat.open}>Book a site visit</Button>
        </Actions>
      </Wrap>
    </Section>
  )
}
