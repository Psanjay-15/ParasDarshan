import styled from 'styled-components'
import { hover, reducedMotion, up } from '../../styles/theme'

export const Track = styled.section`
  position: relative;
  background: var(--cream);
`

export const Stage = styled.div`
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  height: 100svh;
  overflow: clip;
  ${reducedMotion} { position: relative; overflow-x: auto; }
`

export const Strip = styled.div`
  display: flex;
  align-items: center;
  gap: clamp(14px, 2vw, 32px);
  padding-inline: var(--gutter);
  will-change: transform;
`

export const Opening = styled.div`
  flex: none;
  width: min(74vw, 430px);

  h2 { font-size: clamp(2rem, 4.4vw, 4.25rem); }
  p { margin-top: 16px; color: var(--ink-soft); }
`

export const Panel = styled.button`
  flex: none;
  text-align: left;

  .frame {
    display: block;
    overflow: clip;
    height: 58svh;
    aspect-ratio: ${({ $ratio }) => $ratio};
    max-width: 82vw;
  }
  img {
    width: 124%;
    max-width: none;
    height: 100%;
    object-fit: cover;
    transition: scale 1.2s var(--ease);
  }
  .caption { display: block; margin-top: 14px; font-family: var(--caps); font-size: 1.125rem; }

  ${up.md} { .frame { height: 68svh; } }
  ${hover} { &:hover img { scale: 1.04; } }
`

export const Dialog = styled.dialog`
  width: 100vw;
  height: 100dvh;
  max-width: none;
  max-height: none;
  border: 0;
  color: var(--warm);
  background: var(--navy-deep);

  &[open] { animation: open 0.7s var(--ease); }
  @keyframes open { from { clip-path: ellipse(120% 0% at 50% 100%); } to { clip-path: ellipse(150% 150% at 50% 100%); } }

  img { width: 100%; height: calc(100dvh - 84px); object-fit: contain; }
`

export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 84px;
  padding-inline: var(--gutter);

  p { margin-right: auto; font-size: 1rem; line-height: 1.35; }
  button { min-width: 48px; height: 48px; font-size: 1.5rem; line-height: 1; border: 1px solid var(--line-dark); transition: background 0.3s; }
  ${hover} { button:hover { background: var(--navy-hi); } }
`
