import { useImperativeHandle, useRef } from 'react'
import styled from 'styled-components'
import { Caption } from '../../components/ui/Section'
import { residences } from '../../data/project'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'
import { up } from '../../styles/theme'

const SIZE = 400
const largestOf = ({ areas }) => Math.max(...areas)
const MAX_AREA = Math.max(...residences.map(largestOf))
const sideOf = (area) => Math.sqrt(area / MAX_AREA) * (SIZE - 2)
const SIDES = residences.map((home) => sideOf(largestOf(home)))

const Figure = styled.figure`
  /* Phones: a smaller square with its number and caption beside it, so the whole list fits on the same screen. */
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 16px;
  align-items: end;

  svg { width: clamp(112px, 100svh - 490px, min(30svh, 56vw)); height: auto; overflow: visible; }
  .outline { fill: none; stroke: rgba(11, 31, 58, 0.28); vector-effect: non-scaling-stroke; }
  .fill { fill: var(--rose-2); }
  .variant { fill: none; stroke: var(--rose-4); stroke-dasharray: 4 4; vector-effect: non-scaling-stroke; }
  .number { font-family: var(--caps); font-size: 46px; fill: var(--navy-label); }
  .unit { font-family: var(--sans); font-size: 17px; font-weight: 400; fill: var(--navy-label); }
  text { display: none; }
  .readout { margin-bottom: 6px; font-size: 1rem; color: var(--navy-label); }
  .readout .number { margin-right: 6px; font-size: 2.25rem; line-height: 1; }

  ${up.md} {
    display: block;
    svg { width: 100%; }
    figcaption { margin-top: 14px; }
    text { display: block; }
    .readout { display: none; }
  }
`

/**
 * Squares drawn to scale: their areas have the same ratio as the carpet areas.
 * `ref.current.grow(position)` sets the filled square: 0 is the first home, 1 the second, 1.5 halfway to the third.
 * The number always counts to the real area of `home`, so it never rests on a size that does not exist.
 */
export default function AreaFigure({ home, ref }) {
  const root = useRef(null)
  const counter = useRef({ area: largestOf(residences[0]) })
  const area = largestOf(home)

  useImperativeHandle(ref, () => ({
    grow(position) {
      const from = Math.min(Math.floor(position), SIDES.length - 1)
      const to = Math.min(from + 1, SIDES.length - 1)
      const side = SIDES[from] + (SIDES[to] - SIDES[from]) * (position - from)
      const fill = root.current.querySelector('.fill')
      fill.setAttribute('width', side)
      fill.setAttribute('height', side)
      fill.setAttribute('y', SIZE - 1 - side)
    },
  }), [])

  useGSAP(() => {
    const write = () => {
      const text = Math.round(counter.current.area).toLocaleString('en-IN')
      root.current.querySelectorAll('.number').forEach((element) => { element.textContent = text })
    }
    write()
    gsap.to(counter.current, {
      area,
      duration: prefersReducedMotion() ? 0 : 0.5,
      ease: 'power2.out',
      overwrite: true,
      onUpdate: write,
      onComplete: write,
    })
  }, { dependencies: [area], scope: root })

  return (
    <Figure ref={root}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`${home.name}: up to about ${area} square feet, drawn to scale against the other homes`}>
        <rect className="fill" x="1" y={SIZE - 1 - SIDES[0]} width={SIDES[0]} height={SIDES[0]} />
        {SIDES.map((side) => (
          <rect key={side} className="outline" x="1" y={SIZE - 1 - side} width={side} height={side} />
        ))}
        {home.areas.slice(0, -1).map((variant) => {
          const side = sideOf(variant)
          return <rect key={variant} className="variant" x="1" y={SIZE - 1 - side} width={side} height={side} />
        })}
        <text className="number" x="20" y={SIZE - 46} />
        <text className="unit" x="21" y={SIZE - 18}>sq ft carpet, approx.</text>
      </svg>
      <figcaption>
        <p className="readout" aria-hidden="true"><span className="number" />sq ft</p>
        <Caption>Approx. carpet areas, compared to scale. This is not a floor plan.</Caption>
      </figcaption>
    </Figure>
  )
}
