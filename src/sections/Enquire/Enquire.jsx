import { useRef } from 'react'
import styled from 'styled-components'
import SplitHeading from '../../components/motion/SplitHeading'
import WaveEdge from '../../components/motion/WaveEdge'
import Button from '../../components/ui/Button'
import DaySky from '../../components/ui/DaySky'
import Picture from '../../components/ui/Picture'
import { useChat } from '../../hooks/useChat'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { up } from '../../styles/theme'

const Root = styled.section`
  position: relative;
  display: flex;
  min-height: 118svh;
  color: var(--navy-label);
  background: var(--haze);
`

const Scene = styled.div`
  position: absolute;
  inset: 0;
  overflow: clip;
`

const Tower = styled.div`
  position: absolute;
  right: 50%;
  bottom: 0;
  width: 136vw;
  transform: translateX(50%);

  ${up.md} { right: -3vw; width: min(66vw, 112svh); transform: none; }

  img { width: 100%; max-width: none; }
`

const Copy = styled.div`
  position: relative;
  align-self: flex-start;
  padding: 14svh var(--gutter) calc(130vw + 24px);

  h2 { font-size: clamp(2.25rem, 5vw, 5.25rem); }
  p { max-width: 27em; margin-top: 24px; font-size: clamp(1.0625rem, 1.35vw, 1.25rem); }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }

  ${up.md} { align-self: center; padding-block: 14svh; }
`

const Impression = styled.small`
  position: absolute;
  left: var(--gutter);
  bottom: 16px;
  padding: 2px 8px;
  margin-left: -8px;
  font-size: 0.875rem;
  background: rgba(237, 246, 252, 0.8);
`

export default function Enquire() {
  const root = useRef(null)
  const chat = useChat()

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        '[data-tower]',
        { yPercent: 24 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } },
      )
    })
  }, { scope: root })

  return (
    <Root ref={root} id="enquire" aria-label="Enquire">
      <WaveEdge color="sky" />
      <Scene>
        <DaySky />
        <Tower><div data-tower><Picture name="hero-scene" alt="" sizes="(min-width: 900px) 66vw, 136vw" /></div></Tower>
      </Scene>
      <Copy>
        <SplitHeading width="8em">Your home at Paras Darshan</SplitHeading>
        <p>
          Ask Saul, our AI assistant, about homes, prices and the location, or leave your number for a call back from the
          Mandor sales team.
        </p>
        <div className="actions">
          <Button type="button" onClick={chat.open}>Chat with us</Button>
          <Button type="button" $look="dark" onClick={chat.open}>Request a call back</Button>
        </div>
      </Copy>
      <Impression>Artist’s impression</Impression>
    </Root>
  )
}
