import styled from 'styled-components'
import { reducedMotion, up } from '../../styles/theme'

/** The track is taller than the screen; the stage sticks inside it while the scroll drives the camera. */
export const Track = styled.section`
  position: relative;
  height: 320svh;
  ${reducedMotion} { height: auto; }
`

export const Stage = styled.div`
  position: sticky;
  top: 0;
  height: 100svh;
  min-height: 560px;
  overflow: clip;
  color: var(--warm);
  background: var(--navy);
  /* Without motion the two scenes simply follow each other. */
  ${reducedMotion} { position: relative; height: 200svh; }
`

export const Layer = styled.div`
  position: absolute;
  inset: 0;
  will-change: transform;
  ${reducedMotion} { height: 100svh; }
`

export const Title = styled.h1`
  position: absolute;
  inset: 13svh 0 auto;
  text-align: center;
  font-size: 19.5vw;
  line-height: 0.98;
  color: var(--rose-1);

  span { display: block; overflow: clip; overflow-clip-margin: 0.05em; }
  i { display: inline-block; font-style: normal; }

  ${up.md} {
    inset-block-start: 12svh;
    font-size: min(10.4vw, 25svh);
    white-space: nowrap;
    span { display: inline-block; }
    span + span { margin-left: 0.24em; }
  }
`

/**
 * Laid out at twice its resting size and scaled down, so the zoom stays sharp and the GPU never has to
 * redraw it mid-flight. The camera flies towards the point 46% / 44% on the tower.
 */
export const Tower = styled.div`
  --h: 124svh;
  position: absolute;
  left: 50%;
  top: 60svh;
  height: var(--h);
  aspect-ratio: 935 / 1430;
  margin: calc(var(--h) * -0.44) 0 0 calc(var(--h) * -0.3008);
  transform-origin: 46% 44%;
  transform: scale(0.5);
  will-change: transform;

  ${up.md} { --h: 176svh; left: calc(62% - 2.3svh); top: 59.7svh; }

  img { width: 100%; height: 100%; }
`

export const Ground = styled(Layer)`
  background: linear-gradient(180deg, rgba(6, 13, 23, 0.42) 0%, transparent 24%, transparent 44%, rgba(6, 13, 23, 0.86) 66%, rgba(6, 13, 23, 0.96) 100%);

  ${up.md} {
    background:
      linear-gradient(180deg, rgba(6, 13, 23, 0.42) 0%, transparent 22%, transparent 62%, rgba(6, 13, 23, 0.86) 100%),
      linear-gradient(90deg, rgba(6, 13, 23, 0.62) 0%, transparent 46%);
  }
`

export const Intro = styled.div`
  position: absolute;
  inset: auto var(--gutter) 72px;

  p { font-family: var(--italic); font-style: italic; font-weight: 500; }
  .voice { font-size: clamp(1.75rem, 3.2vw, 3rem); line-height: 1.15; max-width: 11em; color: var(--rose-1); }
  .place { margin-top: 10px; font: 400 1.0625rem/1.5 var(--sans); }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; max-width: 440px; margin-top: 22px; }
  .actions > * { flex: 1 1 auto; padding-inline: 16px; }

  ${up.md} {
    inset: auto auto 64px var(--gutter);
    .actions > * { flex: none; padding-inline: 28px; }
  }
  ${reducedMotion} { bottom: calc(100svh + 72px); }
`

export const Balcony = styled(Layer)`
  opacity: 0;
  visibility: hidden;

  img { width: 100%; height: 100%; object-fit: cover; object-position: 72% 50%; }
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, rgba(6, 13, 23, 0.94) 8%, rgba(6, 13, 23, 0.5) 52%, rgba(6, 13, 23, 0.1) 80%);
  }

  ${up.md} {
    &::after { background: linear-gradient(90deg, rgba(6, 13, 23, 0.92) 0%, rgba(6, 13, 23, 0.72) 38%, rgba(6, 13, 23, 0.05) 72%); }
  }
  ${reducedMotion} { top: 100svh; opacity: 1; visibility: visible; }
`

export const Arrival = styled.div`
  position: absolute;
  z-index: 1;
  inset: auto var(--gutter) 108px;

  p { max-width: 26em; margin-top: 22px; font-size: clamp(1.0625rem, 1.4vw, 1.3125rem); color: var(--warm); }
  h2 { max-width: 11em; font-size: clamp(1.875rem, 3.9vw, 4rem); }
  h2 span { display: block; }

  ${up.md} { inset: 50% auto auto var(--gutter); translate: 0 -50%; }
`

export const Impression = styled.p`
  position: absolute;
  z-index: 2;
  left: var(--gutter);
  bottom: 26px;
  font-size: 0.875rem;
  color: var(--warm-soft);
`
