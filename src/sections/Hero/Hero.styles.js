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
  color: var(--navy-label);
  background: var(--haze);
  /* Without motion the two scenes simply follow each other. */
  ${reducedMotion} { position: relative; height: 200svh; }
`

export const Layer = styled.div`
  position: absolute;
  inset: 0;
  will-change: transform;
  ${reducedMotion} { height: 100svh; }
`

/** Mandor is the lead name; the project name sits below it at under half the size. */
export const Title = styled.h1`
  position: absolute;
  inset: 72px var(--gutter) auto;
  text-align: center;
  line-height: 1;
  color: var(--navy-label);

  svg { width: 9.5vw; height: auto; margin: 0 auto 1.2svh; }
  span { display: block; }
  i { display: inline-block; font-style: normal; }
  .brand { overflow: clip; overflow-clip-margin: 0.05em; font-size: min(16.5vw, 9.6svh); letter-spacing: 0.02em; }
  .group { display: none; }
  .project { margin-top: 1svh; font-size: min(6.9vw, 4svh); color: var(--rose-4); }

  ${up.md} {
    inset: 15svh auto auto var(--gutter);
    text-align: left;

    svg { width: min(5.4vw, 10svh); margin: 0 0 2.6svh; }
    .brand { font-size: min(9.1vw, 17.6svh); margin-left: -0.03em; }
    .group { display: block; margin-top: 1svh; font-size: min(1.9vw, 3.6svh); letter-spacing: 0.62em; }
    .project { margin-top: 4.4svh; font-size: min(4vw, 7.6svh); }
  }
`

/**
 * The building, laid out at twice its resting size and scaled down, so the zoom stays sharp and the GPU never has to
 * redraw it mid-flight. The camera flies towards the point 50% / 41%. Within the picture the roof is at 0% and the
 * pavement at 93.8% of the height.
 *
 * Phone: as large as fits between the title and the buttons, pavement just above the buttons.
 * Wide: 108svh from pavement to roof. The ground floor starts below the screen and the first scroll shows it.
 * For the whole building at once on wide screens, change 230svh to 210svh.
 */
export const Tower = styled.div`
  --title: calc(80px + 8.3vw + 2.2svh + min(23.4vw, 13.6svh));
  --ground: min(88.5svh, 100svh - 100px);
  --h: min(320vw, (var(--ground) - var(--title)) / 0.469);
  position: absolute;
  left: 48%;
  top: calc(var(--ground) - var(--h) * 0.264);
  height: var(--h);
  aspect-ratio: 1481 / 1522;
  margin: calc(var(--h) * -0.41) 0 0 calc(var(--h) * -0.4865);
  transform-origin: 50% 41%;
  transform: scale(0.5);
  will-change: transform;

  ${up.md} {
    --h: min(230svh, 146vw);
    left: 71.5%;
    /* Roof just below the top edge; on tall, narrow screens the pavement rests on the bottom edge instead. */
    top: max(1.5svh + var(--h) * 0.205, 100svh - var(--h) * 0.264);
  }

  img {
    width: 100%;
    height: 100%;
    max-width: none;
    /* The road fades out above the buttons on phones and tablets. */
    mask-image: linear-gradient(#000 94%, transparent 99%);
    ${up.md} { mask-image: none; }
  }
`

/** Lets the street melt into the light at the bottom of the screen, behind the buttons. */
export const Haze = styled(Layer)`
  background: linear-gradient(0deg, var(--haze) 70px, transparent 112px);

  ${up.md} { background: linear-gradient(90deg, var(--haze) 0%, transparent 46%) bottom / 100% 20% no-repeat; mask-image: linear-gradient(transparent 78%, #000 100%); }
`

export const Intro = styled.div`
  position: absolute;
  inset: auto var(--gutter) 46px;
  text-align: center;

  p { font-family: var(--italic); font-style: italic; font-weight: 500; }
  .voice { font-size: clamp(1.75rem, 3.2vw, 3rem); line-height: 1.15; max-width: 11em; }
  .voice, .place { display: none; }
  .place { margin-top: 10px; font: 400 1.0625rem/1.5 var(--sans); }
  .actions { display: flex; flex-wrap: wrap; gap: 10px; max-width: 440px; margin: 0 auto; }
  .actions > * { flex: 1 1 auto; padding-inline: 16px; }

  ${up.md} {
    inset: auto auto 64px var(--gutter);
    text-align: left;
    .voice, .place { display: block; }
    .actions { margin: 22px 0 0; }
    .actions > * { flex: none; padding-inline: 28px; }
  }
  ${reducedMotion} { bottom: calc(100svh + 46px); }
`

export const Balcony = styled(Layer)`
  opacity: 0;
  visibility: hidden;
  color: var(--warm);
  background: var(--navy);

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
  z-index: 1;
  left: var(--gutter);
  bottom: 14px;
  font-size: 0.875rem;
  opacity: 0.85;
  /* On phones the building passes behind the caption while it grows. */
  ${Stage} > & { z-index: auto; padding: 2px 8px; margin-left: -8px; background: rgba(237, 246, 252, 0.8); }
  ${up.md} { bottom: 22px; }
  ${reducedMotion} { bottom: auto; top: calc(100svh - 38px); }
`
