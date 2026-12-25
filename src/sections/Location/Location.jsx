import { useRef, useState } from 'react'
import styled from 'styled-components'
import SplitHeading from '../../components/motion/SplitHeading'
import { Columns, Lead, Section, Wrap } from '../../components/ui/Section'
import { ADDRESS, LANDMARK, MAP_EMBED, places, SALES_HOURS } from '../../data/project'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { up } from '../../styles/theme'

const Walk = styled.div`
  margin: clamp(56px, 7vw, 110px) 0;

  .ends { display: flex; justify-content: space-between; gap: 20px; font-family: var(--caps); font-size: clamp(1.0625rem, 2vw, 1.75rem); line-height: 1.25; }
  .ends span:last-child { text-align: right; }
  .line { position: relative; display: flex; justify-content: space-between; height: 24px; margin: 20px 0 16px; }
  .line::before, .progress { content: ''; position: absolute; inset: 11px 0 auto; height: 2px; }
  .line::before { background: var(--line-light); }
  .progress { background: var(--rose-3); transform-origin: left; }
  .minute { width: 2px; height: 24px; background: var(--rose-3); }
  .walker { position: absolute; inset: 0; pointer-events: none; }
  .walker::after {
    content: '';
    position: absolute;
    right: -11px;
    top: 1px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: var(--navy);
    border: 6px solid var(--rose-2);
  }
  p { color: var(--ink-soft); }
`

const Places = styled.div`
  display: grid;
  gap: 34px 36px;

  ${up.sm} { grid-template-columns: 1fr 1fr; }

  address { font-style: normal; grid-column: 1 / -1; max-width: 34em; }
  address p + p { margin-top: 8px; }
  h3 { font-size: 1.125rem; margin-bottom: 10px; }
  li { padding: 10px 0; border-top: 1px solid var(--line-light); }
`

const Map = styled.div`
  position: relative;
  min-height: 460px;
  height: 100%;
  background: var(--cream);

  iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; filter: grayscale(1) sepia(0.2) contrast(0.95); }
  button {
    position: absolute;
    inset: 0;
    width: 100%;
    display: grid;
    place-items: end center;
    padding-bottom: 28px;
  }
  button span { padding: 12px 20px; color: var(--warm); background: var(--navy); font-weight: 400; }
`

export default function Location() {
  const root = useRef(null)
  const [mapActive, setMapActive] = useState(false)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap
        .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '[data-walk]', start: 'top 78%', end: 'top 28%', scrub: true } })
        .from('.progress', { scaleX: 0, duration: 1 }, 0)
        .from('.walker', { xPercent: -100, duration: 1 }, 0)
        .from('.minute', { scaleY: 0, duration: 0.05, stagger: 0.19 }, 0)
    })
  }, { scope: root })

  return (
    <Section ref={root} id="location" $ground="paper" aria-label="Location">
      <Wrap>
        <Columns $columns="1.3fr 1fr" $align="end">
          <SplitHeading>Daulat Nagar, Borivali East</SplitHeading>
          <Lead>A settled neighbourhood of schools, temples, banks and hospitals, a short walk from the train.</Lead>
        </Columns>
        <Walk data-walk>
          <div className="ends">
            <span>Borivali East station</span>
            <span>Paras Darshan</span>
          </div>
          <div className="line" aria-hidden="true">
            <div className="progress" />
            {[0, 1, 2, 3, 4, 5].map((minute) => <i key={minute} className="minute" />)}
            <div className="walker" />
          </div>
          <p>About 300 metres, a five-minute walk. Each mark is one minute.</p>
        </Walk>
        <Columns $align="stretch">
          <Places>
            <address>
              <h3>Paras Darshan</h3>
              <p>{ADDRESS}, Mumbai 400066. {LANDMARK}</p>
              <p>{SALES_HOURS}.</p>
            </address>
            {places.map(([heading, names]) => (
              <div key={heading}>
                <h3>{heading}</h3>
                <ul>{names.map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            ))}
          </Places>
          <Map onPointerLeave={() => setMapActive(false)}>
            <iframe
              title="Map of Daulat Nagar, Borivali East"
              src={MAP_EMBED}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Keeps the page scrolling smoothly over the map until the visitor asks to use it. */}
            {!mapActive && (
              <button type="button" onClick={() => setMapActive(true)}><span>Explore the map</span></button>
            )}
          </Map>
        </Columns>
      </Wrap>
    </Section>
  )
}
