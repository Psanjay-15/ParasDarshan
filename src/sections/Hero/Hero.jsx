import { useRef } from 'react'
import Button from '../../components/ui/Button'
import DaySky from '../../components/ui/DaySky'
import Picture from '../../components/ui/Picture'
import SectionLink from '../../components/ui/SectionLink'
import WaveMark from '../../components/ui/WaveMark'
import { useChat } from '../../hooks/useChat'
import { useTransition } from '../../hooks/useTransition'
import { gsap, MOTION_OK, useGSAP } from '../../lib/gsap'
import { Arrival, Balcony, Haze, Impression, Intro, Layer, Stage, Title, Tower, Track } from './Hero.styles'

const letters = (word) => word.split('').map((letter, index) => <i key={index} data-letter>{letter}</i>)

/** On wide screens the building stands taller than the screen; this is how far its ground floor reaches below. */
const lookDown = () => (window.innerWidth >= 900 ? window.innerHeight * -0.15 : 0)

/** Mandor leads, the whole tower stands beside it, and the scroll flies the camera into the building. */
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
          scrollTrigger: { trigger: track.current, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true },
        })
        // First look down to the shops at street level, then fly in.
        .to('[data-flight]', { y: lookDown, duration: 0.12, ease: 'sine.out' }, 0)
        .to('[data-flight]', { y: 0, duration: 0.3, ease: 'sine.inOut' }, 0.16)
        .to('[data-intro]', { autoAlpha: 0, y: -60, duration: 0.14 }, 0)
        .to('[data-title]', { yPercent: -40, duration: 0.4 }, 0)
        .to('[data-title]', { autoAlpha: 0, duration: 0.12 }, 0.12)
        .to('[data-sky]', { scale: 1.3, duration: 0.6 }, 0)
        .to('[data-haze]', { opacity: 0, duration: 0.3 }, 0.05)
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
        gsap.set('[data-rise]', { yPercent: 12 })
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
        <Layer data-sky><DaySky /></Layer>
        <Tower data-flight>
          <div data-rise>
            <Picture name="hero-scene" sizes="(min-width: 900px) 224vh, 130vh" priority decoding="sync" />
          </div>
        </Tower>
        <Haze data-haze />
        <Title data-title aria-label="Mandor Group. Paras Darshan.">
          <WaveMark />
          <span className="brand" aria-hidden="true">{letters('MANDOR')}</span>
          <span className="group" aria-hidden="true" data-intro-item>Group</span>
          <span className="project" aria-hidden="true" data-intro-item>Paras Darshan</span>
        </Title>
        <Intro data-intro>
          <p className="voice" data-intro-item>A graceful expression of luxury.</p>
          <p className="place" data-intro-item>Borivali East, Mumbai</p>
          <div className="actions" data-intro-item>
            <Button type="button" onClick={chat.open}>Enquire now</Button>
            <Button as={SectionLink} to="residences" $look="dark">Residences &amp; prices</Button>
          </div>
        </Intro>
        <Impression>Artist’s impression</Impression>
        <Balcony data-balcony>
          <Layer data-balcony-image><Picture name="balconies" loading="eager" decoding="sync" /></Layer>
          <Arrival data-arrival>
            <h2><span>Five minutes from the station. </span><span>A world above it.</span></h2>
            <p>About 300 metres from Borivali East station, on SV Road, Daulat Nagar.</p>
          </Arrival>
          <Impression>Artist’s impression</Impression>
        </Balcony>
      </Stage>
    </Track>
  )
}
