import styled from 'styled-components'

const List = styled.ul`
  li {
    display: grid;
    grid-template-columns: 22px 1fr;
    gap: 14px;
    padding: 14px 0;
    border-top: 1px solid var(--line, var(--line-light));
  }
  li:last-child { border-bottom: 1px solid var(--line, var(--line-light)); }
  li::before {
    content: '';
    width: 15px;
    height: 8px;
    margin-top: 7px;
    border: solid var(--rose-3);
    border-width: 0 0 1.5px 1.5px;
    transform: rotate(-45deg);
  }
`

export default function CheckList({ items, ...rest }) {
  return (
    <List {...rest}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </List>
  )
}
