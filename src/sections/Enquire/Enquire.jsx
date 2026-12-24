import { useRef } from 'react'
import styled from 'styled-components'
import SplitHeading from '../../components/motion/SplitHeading'
import Button from '../../components/ui/Button'
import Picture from '../../components/ui/Picture'
import SkyVideo from '../../components/ui/SkyVideo'
import { useChat } from '../../hooks/useChat'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { up } from '../../styles/theme'

const Root = styled.section`
  position: relative;
  display: flex;
  min-height: 118svh;
  overflow: clip;
  color: var(--warm);
  background: var(--navy);
`

const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, var(--navy) 0%, rgba(6, 13, 23, 0.55) 40%, rgba(6, 13, 23, 0.2) 70%, var(--navy-deep) 100%);

  ${up.md} { background: linear-gradient(180deg, var(--navy) 0%, transparent 30%, transparent 70%, var(--navy-deep) 100%), linear-gradient(90deg, rgba(6, 13, 23, 0.8), transparent 62%); }
`

const Tower = styled.div`
  position: absolute;
  right: 50%;
  bottom: -8svh;
  width: 92vw;
  transform: translateX(50%);

  ${up.md} { right: 6vw; bottom: -14svh; width: min(44vw, 82svh); transform: none; }
`

const Copy = styled.div`
  position: relative;
  align-self: flex-start;
  padding: 18svh var(--gutter) 64svh;

  h2 { font-size: clamp(2.25rem, 5vw, 5.25rem); }
  p { max-width: 27em; margin-top: 24px; font-size: clamp(1.0625rem, 1.35vw, 1.25rem); }
  .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 34px; }

  ${up.md} { align-self: center; padding-block: 14svh; }
`

const Impression = styled.small`
  position: absolute;
  left: var(--gutter);
  bottom: 24px;
  font-size: 0.875rem;
  color: var(--warm-soft);
`

export default function Enquire() {
  const root = useRef(null)
  const chat = useChat()

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.fromTo(
        '[data-tower]',
        { yPercent: 34 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true } },
      )
    })
  }, { scope: root })

  return (
    <Root ref={root} id="enquire" aria-label="Enquire">
      <SkyVideo variant="dusk" />
      <Tower><div data-tower><Picture name="tower-cutout" alt="" sizes="(min-width: 900px) 44vw, 92vw" /></div></Tower>
      <Shade />
      <Copy>
        <SplitHeading width="8em">Your home at Paras Darshan</SplitHeading>
        <p>
          Ask Saul, our AI assistant, about homes, prices and the location, or leave your number for a call back from the
          Mandor sales team.
        </p>
        <div className="actions">
          <Button type="button" onClick={chat.open}>Chat with us</Button>
          <Button type="button" $look="ghost" onClick={chat.open}>Request a call back</Button>
        </div>
      </Copy>
      <Impression>Artist’s impression</Impression>
    </Root>
  )
}
