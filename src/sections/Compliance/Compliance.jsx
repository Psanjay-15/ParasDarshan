import { QRCodeSVG } from 'qrcode.react'
import { useRef } from 'react'
import styled from 'styled-components'
import SplitHeading from '../../components/motion/SplitHeading'
import WaveEdge from '../../components/motion/WaveEdge'
import CheckList from '../../components/ui/CheckList'
import { Columns, Section, Wrap } from '../../components/ui/Section'
import { complianceChecks, POSSESSION, RERA_NUMBER, RERA_PROJECT_URL, RERA_SITE, safetyChecks } from '../../data/project'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { up } from '../../styles/theme'

const Lists = styled(Columns)`
  margin-top: clamp(48px, 6vw, 88px);
  h3 { margin-bottom: 20px; font-size: 1.375rem; color: var(--rose-2); }
`

const Rera = styled.div`
  display: grid;
  gap: 28px 44px;
  align-items: center;
  margin-top: clamp(56px, 7vw, 104px);
  padding: clamp(24px, 3.4vw, 52px);
  color: var(--navy-label);
  background: var(--rose-1);

  ${up.md} { grid-template-columns: auto 1fr; }

  .qr { width: 168px; padding: 12px; background: #fff; }
  .qr svg { width: 100%; height: auto; }
  h3 { font-size: clamp(1.25rem, 2.6vw, 2.375rem); overflow-wrap: anywhere; }
  p { max-width: 68ch; margin-top: 12px; }
  a { text-decoration: underline; text-underline-offset: 3px; }
`

export default function Compliance() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('[data-checks] li', {
        autoAlpha: 0,
        x: -28,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.05,
        scrollTrigger: { trigger: '[data-checks]', start: 'top 80%', once: true },
      })
      gsap.fromTo(
        '[data-rera]',
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: '[data-rera]', start: 'top 84%', once: true },
        },
      )
    })
  }, { scope: root })

  return (
    <Section ref={root} id="compliance" $ground="navy" aria-label="Safety and compliance">
      <WaveEdge color="navy" />
      <Wrap>
        <SplitHeading>Clear on every count</SplitHeading>
        <Lists data-checks>
          <div>
            <h3>Compliance</h3>
            <CheckList items={complianceChecks} />
          </div>
          <div>
            <h3>Building safety</h3>
            <CheckList items={safetyChecks} />
          </div>
        </Lists>
        <Rera data-rera>
          <a className="qr" href={RERA_PROJECT_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the Paras Darshan MahaRERA page">
            <QRCodeSVG value={RERA_PROJECT_URL} level="M" fgColor="#0B1626" />
          </a>
          <div>
            <h3>MahaRERA {RERA_NUMBER}</h3>
            <p>
              Paras Darshan is registered with MahaRERA and the details are available at{' '}
              <a href={RERA_SITE} target="_blank" rel="noopener noreferrer">maharera.maharashtra.gov.in</a> under
              registered projects. Developer possession timeline: {POSSESSION}.
            </p>
            <p>
              Plot: CTS / Survey / Final Plot No. 2773, 2773/1 to 3, Eksar, Borivali, Mumbai Suburban 400066.
            </p>
          </div>
        </Rera>
      </Wrap>
    </Section>
  )
}
