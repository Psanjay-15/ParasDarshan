import { useRef } from 'react'
import styled from 'styled-components'
import ScrubText from '../../components/motion/ScrubText'
import WaveEdge from '../../components/motion/WaveEdge'
import FactList from '../../components/ui/FactList'
import Picture from '../../components/ui/Picture'
import { Caption, Columns, Section, Wrap } from '../../components/ui/Section'
import { keyFacts } from '../../data/project'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'

const Story = styled.div`
  .story { font-weight: 300; font-size: clamp(1.5rem, 2.7vw, 2.625rem); line-height: 1.36; }
  .story + .story { margin-top: 1em; }
`

const Frame = styled.div`
  overflow: clip;
  aspect-ratio: 4 / 5;

  img { width: 100%; height: 116%; object-fit: cover; object-position: 60% 40%; }
`

const Facts = styled(FactList)`
  margin-top: clamp(72px, 9vw, 140px);
`

export default function Overview() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const scrollTrigger = { trigger: '[data-frame]', start: 'top bottom', end: 'bottom top', scrub: true }
      gsap.fromTo('[data-frame] img', { yPercent: -13.5 }, { yPercent: 0, ease: 'none', scrollTrigger })
      gsap.from('[data-facts] > div', {
        autoAlpha: 0,
        y: 36,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: { trigger: '[data-facts]', start: 'top 82%', once: true },
      })
    })
  }, { scope: root })

  return (
    <Section ref={root} id="overview" $ground="paper" aria-label="Overview">
      <WaveEdge color="paper" />
      <Wrap>
        <Columns $columns="1.35fr 1fr">
          <Story>
            <ScrubText className="story">
              Paras Darshan is a single G+21 tower on SP Road, Daulat Nagar. 109 homes begin on the 7th floor, above
              shops and offices, five levels of podium parking and a landscaped E-Deck, with gardens, a gym and a
              banquet hall on the rooftop.
            </ScrubText>
            <ScrubText className="story">
              Designed by Horizon Architects and Vastu-compliant, it is a redevelopment by Mandor Group on a
              1,619 sq m plot.
            </ScrubText>
          </Story>
          <figure>
            <Frame data-frame><Picture name="tower" sizes="(min-width: 900px) 40vw, 92vw" /></Frame>
            <Caption as="figcaption" style={{ marginTop: 12 }}>Paras Darshan. Artist’s impression.</Caption>
          </figure>
        </Columns>
        <Facts items={keyFacts} data-facts />
      </Wrap>
    </Section>
  )
}
