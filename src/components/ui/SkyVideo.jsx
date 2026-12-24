import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { skyPoster, skyVideo } from '../../data/media'
import { prefersReducedMotion } from '../../lib/gsap'

const Video = styled.video`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
`

/** Looping sky. Uses the 2160p file on large screens and only plays while visible. $variant: dusk | night. */
export default function SkyVideo({ variant }) {
  const ref = useRef(null)
  const [size] = useState(() => (window.innerWidth * window.devicePixelRatio > 2200 ? 2160 : 1080))

  useEffect(() => {
    const video = ref.current
    if (prefersReducedMotion()) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <Video
      ref={ref}
      src={skyVideo(variant, size)}
      poster={skyPoster(variant)}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
