import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Launcher } from '../components/chat/Chat.styles'
import ChatPanel from '../components/chat/ChatPanel'
import { ChatContext } from '../hooks/useChat'
import { CHAT_EMBED } from '../lib/chat'
import { ScrollTrigger, useGSAP } from '../lib/gsap'

export default function ChatProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const opener = useRef(null)

  // The hero has its own enquiry button, so the launcher waits until the visitor moves on.
  useGSAP(() => {
    ScrollTrigger.create({
      start: () => window.innerHeight * 0.6,
      end: 'max',
      onToggle: ({ isActive }) => setAtTop(!isActive),
    })
  })

  // A callSaul embed script, when configured, takes over from the built-in chat.
  useEffect(() => {
    if (!CHAT_EMBED) return undefined
    const script = document.createElement('script')
    script.src = CHAT_EMBED
    script.async = true
    document.body.append(script)
    return () => script.remove()
  }, [])

  const open = useCallback(() => {
    if (CHAT_EMBED) {
      window.callSaul?.open?.()
      return
    }
    opener.current = document.activeElement
    setIsOpen(true)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    opener.current?.focus({ preventScroll: true })
  }, [])

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close])

  return (
    <ChatContext value={value}>
      {children}
      {!CHAT_EMBED && (
        <>
          <Launcher type="button" onClick={open} $hidden={isOpen || atTop} aria-label="Enquire: chat with Mandor">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 5h16v11H9l-5 4z" />
            </svg>
            <span>Enquire</span>
          </Launcher>
          <ChatPanel isOpen={isOpen} onClose={close} />
        </>
      )}
    </ChatContext>
  )
}
