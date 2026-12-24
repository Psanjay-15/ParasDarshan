import { useTransition } from '../../hooks/useTransition'

/** In-page link that travels with the wave transition. Still a real link: it can be copied or opened in a new tab. */
export default function SectionLink({ to, onClick, children, ...rest }) {
  const { goTo } = useTransition()

  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    onClick?.()
    goTo(to)
  }

  return (
    <a href={`#${to}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
