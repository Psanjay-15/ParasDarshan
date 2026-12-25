import styled from 'styled-components'
import { footerNav } from '../../data/navigation'
import { POSSESSION, RERA_NUMBER, RERA_SITE, SALES_EMAIL, SALES_HOURS } from '../../data/project'
import { useChat } from '../../hooks/useChat'
import { hover, up } from '../../styles/theme'
import Logo from '../ui/Logo'
import { Wrap } from '../ui/Section'
import SectionLink from '../ui/SectionLink'

const Root = styled.footer`
  position: relative;
  padding: clamp(64px, 8vw, 110px) 0 110px;
  background: var(--navy-deep);
  color: var(--warm-soft);
  font-size: 1rem;

  h2 { margin-bottom: 14px; font-size: 1.0625rem; color: var(--rose-2); }
  li { padding: 4px 0; }
  a, button { transition: color 0.3s; text-align: left; }
  ${hover} { a:hover, button:hover { color: var(--rose-1); } }
`

const Columns = styled.div`
  display: grid;
  gap: 44px;
  padding-bottom: 56px;

  ${up.sm} { grid-template-columns: 1fr 1fr; }
  ${up.lg} { grid-template-columns: 1.5fr 1fr 1.2fr 1.2fr; }
`

const About = styled.p`
  max-width: 19em;
  margin-top: 22px;
`

const Legal = styled.div`
  display: grid;
  gap: 14px;
  max-width: 90ch;
  padding-top: 32px;
  border-top: 1px solid var(--line-dark);
  font-size: 0.875rem;
  color: rgba(242, 231, 221, 0.66);

  a { text-decoration: underline; text-underline-offset: 3px; }
`

export default function Footer() {
  const chat = useChat()
  return (
    <Root>
      <Wrap>
        <Columns>
          <div>
            <Logo />
            <About>Residential and commercial development in Mumbai. 15+ years, 5 lakh+ sq ft delivered, 2 lakh+ sq ft upcoming.</About>
          </div>
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <ul>
              {footerNav.map(({ id, label }) => (
                <li key={id}><SectionLink to={id}>{label}</SectionLink></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2>Paras Darshan</h2>
            <ul>
              <li>SV Road, Daulat Nagar</li>
              <li>Borivali East, Mumbai 400066</li>
              <li>MahaRERA: {RERA_NUMBER}</li>
              <li>Developer possession timeline: {POSSESSION}</li>
            </ul>
          </div>
          <div>
            <h2>Enquiries</h2>
            <ul>
              <li><button type="button" onClick={chat.open}>Chat with us</button></li>
              <li><a href={`mailto:${SALES_EMAIL}`}>{SALES_EMAIL}</a></li>
              <li>{SALES_HOURS}</li>
            </ul>
          </div>
        </Columns>
        <Legal>
          <p>
            Paras Darshan is registered with MahaRERA under registration number {RERA_NUMBER} and is available at{' '}
            <a href={RERA_SITE} target="_blank" rel="noopener noreferrer">maharera.maharashtra.gov.in</a> under registered projects.
          </p>
          <p>
            Disclaimer: All images are artist’s impressions for representation only. Furniture, fixtures, false ceilings
            and décor shown are not part of the standard offering. Prices shown are indicative EOI (Expression of
            Interest) phase values, exclusive of GST, stamp duty, registration and other charges, and are not final.
            Areas are approximate carpet areas. This website does not constitute an offer or contract. Please refer to
            the registered agreement for sale for final terms.
          </p>
          <p>© {new Date().getFullYear()} Mandor Group. All rights reserved.</p>
        </Legal>
      </Wrap>
    </Root>
  )
}
