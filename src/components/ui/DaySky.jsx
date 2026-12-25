import { useEffect, useRef } from 'react'
import styled, { keyframes } from 'styled-components'
import { dayClouds } from '../../data/media'
import { reducedMotion } from '../../styles/theme'

const Root = styled.div`
  position: absolute;
  inset: 0;
  overflow: clip;
  background: linear-gradient(180deg, var(--sky) 0%, #A6D2F2 38%, #CFE7F8 72%, var(--haze) 100%);

  &[data-paused] > div { animation-play-state: paused; }
`

const drift = keyframes`
  to { transform: translate3d(calc(var(--strip) * -1), 0, 0); }
`

/** One strip of clouds, repeated. It moves by exactly its own width, so the loop has no visible jump. */
const Clouds = styled.div`
  --strip: ${({ $far }) => ($far ? 'max(74vw, 104svh)' : 'max(130vw, 170svh)')};
  position: absolute;
  top: ${({ $far }) => ($far ? '20%' : '0')};
  left: 0;
  width: calc(100% + var(--strip));
  height: calc(var(--strip) * 0.3646);
  background: url(${dayClouds(1920)}) 0 0 / var(--strip) 100% repeat-x;
  opacity: ${({ $far }) => ($far ? 0.5 : 0.95)};
  animation: ${drift} ${({ $far }) => ($far ? 120 : 85)}s linear infinite;
  will-change: transform;

  @media (min-width: 1500px), (min-width: 900px) and (min-resolution: 1.5dppx) {
    background-image: url(${dayClouds(3840)});
  }
  ${reducedMotion} { animation: none; }
`

/** Clear light-blue sky with a few clouds drifting across, near ones faster than far ones. Moves only while visible. */
export default function DaySky() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      ref.current?.toggleAttribute('data-paused', !entry.isIntersecting)
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <Root ref={ref} aria-hidden="true">
      <Clouds $far />
      <Clouds />
    </Root>
  )
}
