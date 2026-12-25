import { useRef, useState } from 'react'
import styled from 'styled-components'
import SplitHeading from '../../components/motion/SplitHeading'
import WaveEdge from '../../components/motion/WaveEdge'
import Button from '../../components/ui/Button'
import FactList from '../../components/ui/FactList'
import { Columns, Lead, Section, Wrap } from '../../components/ui/Section'
import { EOI_NOTE, paymentFacts, residences } from '../../data/project'
import { useChat } from '../../hooks/useChat'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { hover, up } from '../../styles/theme'
import AreaFigure from './AreaFigure'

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
  padding: 22px 0;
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

  .name { font-family: var(--caps); font-size: clamp(1.625rem, 3.3vw, 3.125rem); line-height: 1.2; }
  .price { font-family: var(--caps); font-size: clamp(1.0625rem, 1.7vw, 1.625rem); white-space: nowrap; }
  .area { grid-column: 1 / -1; color: var(--ink-soft); }

  ${up.md} {
    padding: 26px 0;
    ${({ $active }) => $active && 'padding-left: 28px;'}
  }
  ${hover} { &:hover::before { transform: scaleX(1); } }
`

const PriceHead = styled.p`
  padding-bottom: 14px;
  text-align: right;
  font-size: 0.9375rem;
  color: var(--ink-soft);
`

const Note = styled.p`
  margin-top: 26px;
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
  const [active, setActive] = useState(0)
  const chat = useChat()

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('[data-homes] li', {
        autoAlpha: 0,
        y: 48,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.09,
        scrollTrigger: { trigger: '[data-homes]', start: 'top 80%', once: true },
      })
    })
  }, { scope: root })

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
        <Columns $columns="1.5fr 1fr" style={{ marginTop: 'clamp(48px, 6vw, 96px)' }}>
          <div>
            <PriceHead>Approx. EOI value, starting from*</PriceHead>
            <Homes data-homes>
              {residences.map(({ id, name, note, areaLabel, price }, index) => (
                <li key={id}>
                  <Home
                    type="button"
                    $active={index === active}
                    aria-pressed={index === active}
                    onClick={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onPointerEnter={() => setActive(index)}
                  >
                    <span className="name">{name}</span>
                    <span className="price">{price}</span>
                    <span className="area">{areaLabel}{note && `. ${note}`}</span>
                  </Home>
                </li>
              ))}
            </Homes>
            <Note>{EOI_NOTE}</Note>
          </div>
          <div>
            <AreaFigure home={residences[active]} />
            <FactList items={paymentFacts} cols={2} style={{ marginTop: 36 }} />
          </div>
        </Columns>
        <Actions>
          <Button type="button" $look="dark" onClick={chat.open}>Request floor plans</Button>
          <Button type="button" $look="dark" onClick={chat.open}>Book a site visit</Button>
        </Actions>
      </Wrap>
    </Section>
  )
}
