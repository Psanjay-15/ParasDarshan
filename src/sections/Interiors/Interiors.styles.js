import styled from 'styled-components'
import { reducedMotion, up } from '../../styles/theme'

export const Track = styled.div`
  position: relative;
  height: 300svh;
  background: var(--cream);
`

export const Stage = styled.div`
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: clip;
  color: var(--warm);
  background: var(--navy-deep);
  ${reducedMotion} { clip-path: none !important; }
`

/** Phones keep the picture above the text; larger screens let it fill the stage. */
export const View = styled.div`
  --view: round(72svh, 1px);
  position: absolute;
  inset: 0 0 auto;
  height: var(--view);
  overflow: clip;

  ${up.md} { --view: 100svh; }
`

/** Always covers the view at the render's own 16:9 ratio, so hotspot percentages stay on target. */
export const Room = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: max(100vw, var(--view) * 1.7778);
  aspect-ratio: 16 / 9;
  translate: -50% -50%;

  img { width: 100%; height: 100%; }
`

export const Shade = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, var(--navy-deep) 0%, transparent 26%);

  ${up.md} { background: linear-gradient(0deg, rgba(6, 13, 23, 0.9) 0%, rgba(6, 13, 23, 0.3) 40%, transparent 60%); }
`

export const Dot = styled.button`
  position: absolute;
  width: 48px;
  height: 48px;
  margin: -24px 0 0 -24px;
  scale: ${({ $shown }) => ($shown ? 1 : 0)};
  transition: scale 0.6s var(--ease);

  &::before, &::after { content: ''; position: absolute; border-radius: 50%; }
  &::before {
    inset: 16px;
    background: ${({ $active }) => ($active ? 'var(--rose-2)' : 'var(--warm)')};
    transition: background 0.4s;
  }
  &::after {
    inset: 6px;
    border: 1.5px solid var(--rose-1);
    scale: ${({ $active }) => ($active ? 1 : 0.4)};
    opacity: ${({ $active }) => ($active ? 1 : 0)};
    transition: scale 0.6s var(--ease), opacity 0.4s;
  }
`

export const Notes = styled.div`
  position: absolute;
  left: var(--gutter);
  right: var(--gutter);
  top: 73svh;
  height: 150px;

  ${up.md} { top: auto; bottom: 72px; }
`

export const Note = styled.div`
  position: absolute;
  inset: 0 0 auto;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  visibility: ${({ $active }) => ($active ? 'visible' : 'hidden')};
  transform: translateY(${({ $active }) => ($active ? '0' : '24px')});
  transition: opacity 0.5s var(--ease), transform 0.7s var(--ease), visibility 0.5s;

  ${up.md} { inset: auto 0 0; }

  h3 { font-size: clamp(1.375rem, 3.2vw, 3rem); }
  p { max-width: 34em; margin-top: 8px; }
`

export const Disclaimer = styled.p`
  position: absolute;
  left: var(--gutter);
  right: 96px;
  bottom: 26px;
  font-size: 0.875rem;
  line-height: 1.45;
  color: var(--warm-soft);
`
