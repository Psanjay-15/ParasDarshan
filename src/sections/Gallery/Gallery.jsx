import { useRef, useState } from 'react'
import Picture from '../../components/ui/Picture'
import { images } from '../../data/media'
import { gallery } from '../../data/project'
import { useScrollLock } from '../../hooks/useScrollLock'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../../lib/gsap'
import { Controls, Dialog, Opening, Panel, Stage, Strip, Track } from './Gallery.styles'

/** Vertical scroll moves the strip sideways. Pick a picture to see it full screen. */
export default function Gallery() {
  const track = useRef(null)
  const strip = useRef(null)
  const dialog = useRef(null)
  const [current, setCurrent] = useState(null)
  const isOpen = current !== null

  useScrollLock(isOpen)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      const distance = () => Math.max(0, strip.current.scrollWidth - window.innerWidth)
      const measure = () => { track.current.style.height = `${window.innerHeight + distance()}px` }
      measure()
      ScrollTrigger.addEventListener('refreshInit', measure)

      const scrollTrigger = { trigger: track.current, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true }
      gsap.to(strip.current, { x: () => -distance(), ease: 'none', scrollTrigger })
      gsap.fromTo('[data-panel] img', { xPercent: -18 }, { xPercent: 0, ease: 'none', scrollTrigger: { ...scrollTrigger, start: 'top bottom' } })

      return () => {
        ScrollTrigger.removeEventListener('refreshInit', measure)
        if (track.current) track.current.style.height = ''
      }
    })
  }, { scope: track })

  const open = (index) => {
    setCurrent(index)
    dialog.current.showModal()
  }
  const step = (by) => setCurrent((index) => (index + by + gallery.length) % gallery.length)
  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  return (
    <Track ref={track} id="gallery" aria-label="Gallery">
      <Stage>
        <Strip ref={strip}>
          <Opening>
            <h2>A closer look</h2>
            <p>All images are artist’s impressions. Select one to view it full screen.</p>
          </Opening>
          {gallery.map(({ image, caption, focus }, index) => (
            <Panel
              key={image}
              type="button"
              data-panel
              $ratio={image === 'tower-day' ? '4 / 5' : `${images[image].width} / ${images[image].height}`}
              onClick={() => open(index)}
            >
              <span className="frame">
                <Picture name={image} sizes="(min-width: 900px) 125vh, 100vw" style={{ objectPosition: focus }} />
              </span>
              <span className="caption">{caption}</span>
            </Panel>
          ))}
        </Strip>
      </Stage>
      <Dialog ref={dialog} aria-label="Full-screen gallery" onClose={() => setCurrent(null)} onKeyDown={onKeyDown}>
        {isOpen && (
          <>
            <Picture key={current} name={gallery[current].image} loading="eager" />
            <Controls>
              <p>{gallery[current].caption}. Artist’s impression.</p>
              <button type="button" onClick={() => step(-1)} aria-label="Previous image">←</button>
              <button type="button" onClick={() => step(1)} aria-label="Next image">→</button>
              <button type="button" onClick={() => dialog.current.close()} aria-label="Close">×</button>
            </Controls>
          </>
        )}
      </Dialog>
    </Track>
  )
}
