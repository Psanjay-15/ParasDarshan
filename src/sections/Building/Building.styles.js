import styled from 'styled-components'
import { reducedMotion, up } from '../../styles/theme'

export const Track = styled.section`
  position: relative;
  height: 440svh;
  color: var(--navy-label);
  background: var(--haze);
`

export const Stage = styled.div`
  position: sticky;
  top: 0;
  height: 100svh;
  min-height: 560px;
  overflow: clip;
`

/** Sized by width so the camera can travel from the shops to the roofline. */
export const Tower = styled.div`
  position: absolute;
  left: 50%;
  top: 0;
  width: min(118vw, 74svh);
  aspect-ratio: 935 / 1430;
  margin-left: calc(min(118vw, 74svh) / -2);
  will-change: transform;

  ${up.md} { left: auto; right: 4vw; margin: 0; width: min(50vw, 96svh); }

  img, svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  /* Floors that are not being described step back to a pale stone. */
  img:first-child { filter: sepia(0.3) saturate(0.45) contrast(0.6) brightness(1.2); }
  polygon { fill: none; stroke: var(--rose-4); stroke-width: 2; vector-effect: non-scaling-stroke; }
`

export const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, var(--haze) 41%, transparent 56%);

  ${up.md} {
    background:
      linear-gradient(0deg, var(--haze) 1%, transparent 9%);
  }
`

export const Copy = styled.div`
  position: absolute;
  inset: auto var(--gutter) 78px;

  > h2 { font-size: clamp(1.125rem, 1.7vw, 1.5rem); }

  ${up.md} { inset: 0 auto 0 var(--gutter); width: 40vw; display: flex; flex-direction: column; justify-content: center; }
`

export const Slides = styled.div`
  position: relative;
  height: 172px;
  margin: 8px 0 10px;

  ${up.md} { height: clamp(270px, 24vw, 370px); margin: 26px 0 30px; }
`

export const Slide = styled.div`
  position: absolute;
  inset: 0;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  visibility: ${({ $active }) => ($active ? 'visible' : 'hidden')};
  transform: translateY(${({ $active, $passed }) => ($active ? '0' : $passed ? '-44px' : '44px')});
  transition: opacity 0.5s var(--ease), transform 0.8s var(--ease), visibility 0.5s;
  transition-delay: ${({ $active }) => ($active ? '0.16s' : '0s')};
  ${reducedMotion} { transition: none; }

  .floor { font-family: var(--caps); font-size: clamp(2.75rem, 7vw, 7rem); line-height: 1.05; color: var(--navy-label); white-space: nowrap; }
  h3 { margin-top: 6px; font-size: clamp(1.25rem, 2.2vw, 2.125rem); }
  p:last-child { max-width: 24em; margin-top: 10px; font-size: clamp(1.0625rem, 1.3vw, 1.25rem); }
`

export const Levels = styled.ol`
  display: flex;
  gap: 6px;
  list-style: none;

  li { flex: 1; }
  button {
    width: 100%;
    min-height: 44px;
    padding-top: 8px;
    font-size: 0.875rem;
    line-height: 1.2;
    text-align: left;
    color: var(--navy-label);
    border-top: 2px solid rgba(11, 31, 58, 0.28);
    transition: color 0.4s, border-color 0.4s;
  }
  button[aria-current] { font-weight: 500; border-color: var(--rose-4); }
`

export const Impression = styled.p`
  display: none;
  ${up.md} {
    display: block;
    position: absolute;
    left: var(--gutter);
    bottom: 22px;
    font-size: 0.875rem;
    color: var(--navy-label);
  }
`
