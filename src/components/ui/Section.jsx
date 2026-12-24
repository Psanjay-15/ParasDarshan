import styled from 'styled-components'
import { up } from '../../styles/theme'

const grounds = {
  paper: { background: 'var(--paper)' },
  cream: { background: 'var(--cream)' },
  navy: {
    background: 'var(--navy)',
    color: 'var(--warm)',
    '--line': 'var(--line-dark)',
    '--label': 'var(--rose-2)',
    '--body': 'var(--warm-soft)',
  },
}

/** Full-width band. $ground: paper | cream | navy. */
export const Section = styled.section`
  position: relative;
  padding: var(--section) 0;
  ${({ $ground = 'paper' }) => grounds[$ground]}
`

export const Wrap = styled.div`
  width: min(1440px, 100% - 2 * var(--gutter));
  margin-inline: auto;
`

export const Columns = styled.div`
  display: grid;
  gap: 40px clamp(40px, 7vw, 120px);
  align-items: ${({ $align = 'start' }) => $align};

  ${up.md} { grid-template-columns: ${({ $columns = '1fr 1fr' }) => $columns}; }
`

export const Lead = styled.p`
  max-width: 36em;
  font-size: clamp(1.0625rem, 1.35vw, 1.25rem);
  color: var(--body, var(--ink-soft));
`

export const Caption = styled.p`
  font-size: 0.875rem;
  line-height: 1.5;
  color: var(--body, var(--ink-soft));
`
