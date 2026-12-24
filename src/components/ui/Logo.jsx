import styled from 'styled-components'
import WaveMark from './WaveMark'

const Wrap = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 14px;
  color: var(--warm);

  svg { width: 36px; height: 32px; }
`

const Word = styled.span`
  font-family: var(--caps);
  font-size: 1.125rem;
  letter-spacing: 0.24em;
  line-height: 1;
`

export default function Logo() {
  return (
    <Wrap>
      <WaveMark />
      <Word>MANDOR</Word>
    </Wrap>
  )
}
