import styled from 'styled-components'
import { reducedMotion, up } from '../../styles/theme'

export const Track = styled.section`
  position: relative;
  height: 440svh;
  color: var(--warm);
  background: var(--navy);
`

export const Stage = styled.div`
  position: sticky;
  top: 0;
  height: 100svh;
  min-height: 560px;
  overflow: clip;
`

export const Night = styled.div`
  position: absolute;
  inset: 0;
  opacity: 0.55;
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
  img:first-child { filter: brightness(0.34) saturate(0.7); }
  polygon { fill: none; stroke: var(--rose-1); stroke-width: 1.5; vector-effect: non-scaling-stroke; }
`

export const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, var(--navy) 41%, transparent 56%);

  ${up.md} {
    background:
      linear-gradient(0deg, var(--navy) 1%, transparent 9%),
      linear-gradient(90deg, var(--navy) 14%, rgba(11, 22, 38, 0.5) 46%, transparent 64%);
  }
`

export const Copy = styled.div`
  position: absolute;
  inset: auto var(--gutter) 78px;

  > h2 { font-size: clamp(1.125rem, 1.7vw, 1.5rem); color: var(--rose-2); }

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

  .floor { font-family: var(--caps); font-size: clamp(2.75rem, 7vw, 7rem); line-height: 1.05; color: var(--rose-1); white-space: nowrap; }
  h3 { margin-top: 6px; font-size: clamp(1.25rem, 2.2vw, 2.125rem); }
  p:last-child { max-width: 24em; margin-top: 10px; font-size: clamp(1.0625rem, 1.3vw, 1.25rem); color: var(--warm-soft); }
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
    color: var(--warm-soft);
    border-top: 2px solid var(--line-dark);
    transition: color 0.4s, border-color 0.4s;
  }
  button[aria-current] { color: var(--rose-1); border-color: var(--rose-2); }
`

export const Impression = styled.p`
  display: none;
  ${up.md} {
    display: block;
    position: absolute;
    right: var(--gutter);
    bottom: 26px;
    font-size: 0.875rem;
    color: var(--warm-soft);
  }
`
