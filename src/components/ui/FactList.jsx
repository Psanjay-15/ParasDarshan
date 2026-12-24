import styled from 'styled-components'
import { up } from '../../styles/theme'

const List = styled.dl`
  display: grid;
  grid-template-columns: repeat(${({ $base }) => $base}, 1fr);
  column-gap: 28px;

  > div {
    padding: 22px 0;
    border-top: 1px solid var(--line, var(--line-light));
  }
  dt { font-size: 0.9375rem; color: var(--label, var(--ink-soft)); }
  dd {
    margin-top: 4px;
    font-family: var(--caps);
    font-size: clamp(1.0625rem, 1.5vw, 1.375rem);
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  ${up.md} { grid-template-columns: repeat(${({ $cols }) => $cols}, 1fr); }
`

export default function FactList({ items, cols = 4, base = 1, ...rest }) {
  return (
    <List $cols={cols} $base={base} {...rest}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </List>
  )
}
