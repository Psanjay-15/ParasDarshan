import styled from 'styled-components'
import WaveMark from '../ui/WaveMark'

const Root = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  overflow: hidden;
`

const Band = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ $color }) => `var(--${$color})`};
  color: ${({ $color }) => `var(--${$color})`};

  svg { position: absolute; left: 0; width: 100%; height: 16vh; fill: currentColor; }
  svg:first-child { bottom: calc(100% - 1px); }
  svg:last-child { top: calc(100% - 1px); }
`

const Mark = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;

  svg { width: clamp(84px, 9vw, 132px); height: auto; }
`

const CURVE = 'C30 2 56 8 82 22 C104 34 118 38 130 38 C142 38 156 34 178 22 C204 8 230 2 260 2'
const BANDS = ['rose-2', 'rose-4', 'navy-hi', 'navy']

/** Four wave bands (the brand mark, full screen) used as preloader and as the transition between sections. */
export default function WaveCurtain({ ref }) {
  return (
    <Root ref={ref} aria-hidden="true">
      {BANDS.map((color) => (
        <Band key={color} $color={color} data-curtain>
          <svg viewBox="0 0 260 40" preserveAspectRatio="none"><path d={`M0 2 ${CURVE} V40 H0 Z`} /></svg>
          <svg viewBox="0 0 260 40" preserveAspectRatio="none"><path d={`M0 0 V2 ${CURVE} V0 Z`} /></svg>
        </Band>
      ))}
      <Mark data-mark><WaveMark /></Mark>
    </Root>
  )
}
