import styled from 'styled-components'
import { hover, up } from '../../styles/theme'

export const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 50;
  /* Navy over the day sky of the hero, light once the bar or the menu is dark. */
  color: ${({ $light }) => ($light ? 'var(--warm)' : 'var(--navy-label)')};
  transform: translateY(${({ $hidden }) => ($hidden ? '-100%' : '0')});
  transition: transform 0.6s var(--ease), background 0.5s var(--ease), color 0.5s var(--ease);
  background: ${({ $solid }) => ($solid ? 'var(--navy)' : 'transparent')};

  &:focus-within { transform: none; }
`

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  height: 76px;
  padding-inline: var(--gutter);

  ${up.lg} { grid-template-columns: 1fr auto 1fr; }
`

/** The hero already carries the Mandor name at full size, so the small logo waits until that has scrolled away. */
export const Brand = styled.div`
  justify-self: start;
  opacity: ${({ $shown }) => ($shown ? 1 : 0)};
  visibility: ${({ $shown }) => ($shown ? 'visible' : 'hidden')};
  transition: opacity 0.5s var(--ease), visibility 0.5s;
`

export const Nav = styled.nav`
  display: none;
  gap: 32px;

  a {
    position: relative;
    padding: 8px 0;
    font-size: 1rem;
    font-weight: 400;
  }
  a::after {
    content: '';
    position: absolute;
    inset: auto 0 4px;
    height: 1px;
    background: var(--rose-2);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s var(--ease);
  }
  ${hover} {
    a:hover::after { transform: scaleX(1); transform-origin: left; }
  }

  ${up.lg} { display: flex; }
`

export const Actions = styled.div`
  display: none;
  justify-self: end;

  button { min-height: 44px; }

  ${up.lg} { display: block; }
`

export const MenuButton = styled.button`
  position: relative;
  width: 44px;
  height: 44px;
  margin-right: -10px;

  span {
    position: absolute;
    left: 10px;
    right: 10px;
    top: 21px;
    height: 1.5px;
    background: currentColor;
    transition: transform 0.45s var(--ease);
  }
  span:first-child { transform: ${({ $open }) => ($open ? 'rotate(45deg)' : 'translateY(-4.5px)')}; }
  span:last-child { transform: ${({ $open }) => ($open ? 'rotate(-45deg)' : 'translateY(4.5px)')}; }

  ${up.lg} { display: none; }
`

export const Menu = styled.div`
  position: fixed;
  inset: 0;
  z-index: 45;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 40px;
  padding: 96px var(--gutter) 48px;
  background: var(--navy);
  color: var(--warm);
  clip-path: ${({ $open }) => ($open ? 'ellipse(150% 130% at 50% 0%)' : 'ellipse(150% 0% at 50% 0%)')};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: clip-path 0.8s var(--ease), visibility 0s ${({ $open }) => ($open ? '0s' : '0.8s')};

  nav { display: grid; gap: 14px; }
  nav a {
    font-family: var(--caps);
    font-size: clamp(1.75rem, 8.4vw, 2.75rem);
    line-height: 1.25;
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    transform: translateY(${({ $open }) => ($open ? '0' : '28px')});
    transition: opacity 0.6s var(--ease), transform 0.6s var(--ease);
    transition-delay: calc(${({ $open }) => ($open ? '0.18s + var(--i) * 0.05s' : '0s')});
  }

  ${up.lg} { display: none; }
`
