import { useRef } from 'react'
import Button from '../../components/ui/Button'
import Picture from '../../components/ui/Picture'
import SectionLink from '../../components/ui/SectionLink'
import SkyVideo from '../../components/ui/SkyVideo'
import { useChat } from '../../hooks/useChat'
import { useTransition } from '../../hooks/useTransition'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { Arrival, Balcony, Ground, Impression, Intro, Layer, Stage, Title, Tower, Track } from './Hero.styles'

const letters = (word) => word.split('').map((letter, index) => <i key={index} data-letter>{letter}</i>)

/** Sky → tower → balcony: the scroll flies the camera into the building. */
export default function Hero() {
  const track = useRef(null)
  const chat = useChat()
  const { isReady } = useTransition()

  // Scroll-driven flight.
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: track.current, start: 'top top', end: 'bottom bottom', scrub: true },
        })
        .to('[data-intro]', { autoAlpha: 0, y: -60, duration: 0.14 }, 0)
        .to('[data-title]', { yPercent: -70, scale: 1.16, duration: 0.4 }, 0)
        .to('[data-title]', { autoAlpha: 0, duration: 0.14 }, 0.2)
        .to('[data-sky]', { scale: 1.3, duration: 0.6 }, 0)
        .to('[data-ground]', { opacity: 0, duration: 0.3 }, 0.05)
        .fromTo('[data-flight]', { scale: 0.5 }, { scale: 2.5, xPercent: -8, duration: 0.56, ease: 'power2.in' }, 0)
        .to('[data-balcony]', { autoAlpha: 1, duration: 0.14 }, 0.42)
        .fromTo('[data-balcony-image]', { scale: 1.5 }, { scale: 1, duration: 0.42, ease: 'power2.out' }, 0.42)
        .fromTo('[data-arrival] > *', { autoAlpha: 0, y: 70 }, { autoAlpha: 1, y: 0, duration: 0.16, stagger: 0.05, ease: 'power2.out' }, 0.56)
        .to({}, { duration: 0.12 })
    })
  }, { scope: track })

  // Entrance, played as the preloader curtain opens.
  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      if (!isReady) {
        gsap.set('[data-letter]', { yPercent: 110 })
        gsap.set('[data-rise]', { yPercent: 22 })
        gsap.set('[data-intro-item]', { autoAlpha: 0, y: 30 })
        return
      }
      gsap
        .timeline({ delay: 0.45 })
        .to('[data-rise]', { yPercent: 0, duration: 1.9, ease: 'expo.out' }, 0)
        .to('[data-letter]', { yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: 0.04 }, 0.15)
        .to('[data-intro-item]', { autoAlpha: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }, 0.8)
    })
  }, { scope: track, dependencies: [isReady] })

  return (
    <Track ref={track} id="top" aria-label="Paras Darshan">
      <Stage>
        <Layer data-sky><SkyVideo variant="dusk" /></Layer>
        <Title data-title aria-label="Paras Darshan">
          <span aria-hidden="true">{letters('PARAS')}</span>
          <span aria-hidden="true">{letters('DARSHAN')}</span>
        </Title>
        <Tower data-flight>
          <div data-rise>
            <Picture name="tower-cutout" sizes="(min-width: 900px) 115vh, 97vh" priority decoding="sync" />
          </div>
        </Tower>
        <Ground data-ground />
        <Intro data-intro>
          <p className="voice" data-intro-item>A graceful expression of luxury.</p>
          <p className="place" data-intro-item>Borivali East, Mumbai</p>
          <div className="actions" data-intro-item>
            <Button type="button" onClick={chat.open}>Enquire now</Button>
            <Button as={SectionLink} to="residences" $look="ghost">Residences &amp; prices</Button>
          </div>
        </Intro>
        <Balcony data-balcony>
          <Layer data-balcony-image><Picture name="balconies" loading="eager" decoding="sync" /></Layer>
          <Arrival data-arrival>
            <h2><span>Five minutes from the station. </span><span>A world above it.</span></h2>
            <p>About 300 metres from Borivali East station, on SP Road, Daulat Nagar.</p>
          </Arrival>
        </Balcony>
        <Impression>Artist’s impression</Impression>
      </Stage>
    </Track>
  )
}
