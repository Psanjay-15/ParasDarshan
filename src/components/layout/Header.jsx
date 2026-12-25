import { useEffect, useRef, useState } from 'react'
import { mainNav } from '../../data/navigation'
import { useChat } from '../../hooks/useChat'
import { useScrollLock } from '../../hooks/useScrollLock'
import { ScrollTrigger, useGSAP } from '../../lib/gsap'
import Button from '../ui/Button'
import Logo from '../ui/Logo'
import SectionLink from '../ui/SectionLink'
import { Actions, Bar, Brand, Menu, MenuButton, Nav, Row } from './Header.styles'

export default function Header() {
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)
  const chat = useChat()

  useScrollLock(menuOpen)

  // Out of the way while reading down, back as soon as the visitor scrolls up.
  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: ({ direction, scroll }) => {
        const top = scroll()
        setSolid(top > window.innerHeight * 0.6)
        setHidden(direction === 1 && top > 120)
      },
    })
  })

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <Bar $hidden={hidden && !menuOpen} $solid={solid && !menuOpen} $light={solid || menuOpen}>
        <Row>
          <Nav aria-label="Main">
            {mainNav.map(({ id, label }) => (
              <SectionLink key={id} to={id}>{label}</SectionLink>
            ))}
          </Nav>
          <Brand $shown={solid || menuOpen}>
            <SectionLink to="top" aria-label="Mandor Group, back to top" onClick={closeMenu}><Logo /></SectionLink>
          </Brand>
          <Actions><Button type="button" onClick={chat.open}>Enquire</Button></Actions>
          <MenuButton
            ref={menuButton}
            type="button"
            $open={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span /><span />
          </MenuButton>
        </Row>
      </Bar>
      <Menu $open={menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile">
          {mainNav.map(({ id, label }, index) => (
            <SectionLink key={id} to={id} onClick={closeMenu} style={{ '--i': index }}>{label}</SectionLink>
          ))}
        </nav>
        <Button type="button" onClick={() => { closeMenu(); chat.open() }}>Enquire now</Button>
      </Menu>
    </>
  )
}
