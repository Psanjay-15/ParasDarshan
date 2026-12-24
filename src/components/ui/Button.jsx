import styled, { css } from 'styled-components'
import { hover } from '../../styles/theme'

const looks = {
  rose: css`
    --fill: var(--rose-1);
    color: var(--navy);
    background: var(--rose-2);
    border-color: var(--rose-2);
  `,
  ghost: css`
    --fill: var(--warm);
    --on-fill: var(--navy);
    color: var(--warm);
    border-color: rgba(242, 231, 221, 0.55);
  `,
  dark: css`
    --fill: var(--navy);
    --on-fill: var(--warm);
    color: var(--navy-label);
    border-color: var(--navy-label);
  `,
}

/** Colour rises from the bottom edge on hover. $look: rose | ghost | dark. */
const Button = styled.button`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 28px;
  font-size: 0.9375rem;
  font-weight: 400;
  letter-spacing: 0.06em;
  white-space: nowrap;
  border: 1px solid;
  transition: color 0.4s var(--ease);
  ${({ $look = 'rose' }) => looks[$look]}

  &::before {
    content: '';
    position: absolute;
    inset: -1px;
    z-index: -1;
    background: var(--fill);
    clip-path: ellipse(80% 0% at 50% 100%);
    transition: clip-path 0.55s var(--ease);
  }

  ${hover} {
    &:hover { color: var(--on-fill, var(--navy)); }
    &:hover::before { clip-path: ellipse(120% 180% at 50% 100%); }
  }
`

export default Button
