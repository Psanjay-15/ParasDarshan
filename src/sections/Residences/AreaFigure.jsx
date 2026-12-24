import { useRef } from 'react'
import styled from 'styled-components'
import { Caption } from '../../components/ui/Section'
import { residences } from '../../data/project'
import { gsap, prefersReducedMotion, useGSAP } from '../../lib/gsap'

const SIZE = 400
const largestOf = ({ areas }) => Math.max(...areas)
const MAX_AREA = Math.max(...residences.map(largestOf))
const sideOf = (area) => Math.sqrt(area / MAX_AREA) * (SIZE - 2)

const Figure = styled.figure`
  svg { width: 100%; height: auto; overflow: visible; }
  .outline { fill: none; stroke: rgba(11, 31, 58, 0.28); vector-effect: non-scaling-stroke; }
  .fill { fill: var(--rose-2); }
  .variant { fill: none; stroke: var(--rose-4); stroke-dasharray: 4 4; vector-effect: non-scaling-stroke; }
  .number { font-family: var(--caps); font-size: 46px; fill: var(--navy-label); }
  .unit { font-family: var(--sans); font-size: 17px; font-weight: 400; fill: var(--navy-label); }
`

/** Squares drawn to scale: their areas have the same ratio as the carpet areas. */
export default function AreaFigure({ home }) {
  const root = useRef(null)
  const shown = useRef({ area: largestOf(residences[0]) })
  const area = largestOf(home)

  useGSAP(() => {
    const draw = () => {
      const side = sideOf(shown.current.area)
      const fill = root.current.querySelector('.fill')
      fill.setAttribute('width', side)
      fill.setAttribute('height', side)
      fill.setAttribute('y', SIZE - 1 - side)
      root.current.querySelector('.number').textContent = Math.round(shown.current.area).toLocaleString('en-IN')
    }
    draw()
    gsap.to(shown.current, {
      area,
      duration: prefersReducedMotion() ? 0 : 0.9,
      ease: 'power3.inOut',
      overwrite: true,
      onUpdate: draw,
    })
  }, { dependencies: [area], scope: root })

  return (
    <Figure ref={root}>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`${home.name}: up to about ${area} square feet, drawn to scale against the other homes`}>
        <rect className="fill" x="1" />
        {residences.map((item) => {
          const side = sideOf(largestOf(item))
          return <rect key={item.id} className="outline" x="1" y={SIZE - 1 - side} width={side} height={side} />
        })}
        {home.areas.slice(0, -1).map((variant) => {
          const side = sideOf(variant)
          return <rect key={variant} className="variant" x="1" y={SIZE - 1 - side} width={side} height={side} />
        })}
        <text className="number" x="20" y={SIZE - 46} />
        <text className="unit" x="21" y={SIZE - 22}>sq ft carpet, approx.</text>
      </svg>
      <Caption as="figcaption" style={{ marginTop: 14 }}>
        Squares compare carpet areas to scale. This is not a floor plan.
      </Caption>
    </Figure>
  )
}
