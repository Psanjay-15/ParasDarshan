import { useEffect, useRef, useState } from 'react'
import { CHIPS, GREETING } from '../../data/chatKnowledge'
import { SALES_EMAIL } from '../../data/project'
import { CHAT_ENDPOINT, findAnswer, leadEmailUrl, openEmail, postLead } from '../../lib/chat'
import WaveMark from '../ui/WaveMark'
import { Bubble, Chips, Composer, Log, Panel, Powered, Top } from './Chat.styles'
import LeadForm from './LeadForm'

const WELCOME = [{ id: 0, text: GREETING, chips: true }]

export default function ChatPanel({ isOpen, onClose }) {
  const [messages, setMessages] = useState(WELCOME)
  const [typing, setTyping] = useState(false)
  const nextId = useRef(1)
  const timer = useRef(null)
  const log = useRef(null)
  const input = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (isOpen) input.current.focus({ preventScroll: true })
  }, [isOpen])

  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const add = (message) => {
    const id = nextId.current
    nextId.current += 1
    setMessages((list) => [...list, { ...message, id }])
  }

  const reply = ({ text, ...extras }) => {
    setTyping(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      setTyping(false)
      add({ text, ...extras })
    }, Math.min(400 + text.length * 4, 1100))
  }

  const ask = (text, query = text) => {
    add({ text, mine: true })
    const { answer, form } = findAnswer(query)
    reply({ text: answer, form })
  }

  const handleSend = (event) => {
    event.preventDefault()
    const text = input.current.value.trim()
    if (!text) return
    input.current.value = ''
    ask(text)
  }

  const handleLead = async (details) => {
    const firstName = details.name.split(' ')[0]
    const emailUrl = leadEmailUrl(details)
    add({ text: [details.name, details.phone, details.interest].filter(Boolean).join(' · '), mine: true })

    if (!CHAT_ENDPOINT) {
      openEmail(emailUrl)
      reply({
        text: `Thank you, ${firstName}. Your email app should now be open with your details filled in. Press send there and the Mandor sales team will have them.`,
        emailUrl,
        chips: true,
      })
      return
    }
    try {
      await postLead({
        ...details,
        page: window.location.pathname,
        transcript: messages.map(({ text, mine }) => ({ who: mine ? 'me' : 'bot', text })),
        createdAt: new Date().toISOString(),
      })
      reply({
        text: `Thank you, ${firstName}. The Mandor sales team will call you back. Anything else I can help with meanwhile?`,
        chips: true,
      })
    } catch {
      reply({ text: 'Your details did not go through, so the sales team has not received them yet. Please send them by email instead.', emailUrl })
    }
  }

  const latest = messages.at(-1)

  return (
    <Panel
      $open={isOpen}
      inert={!isOpen}
      role="dialog"
      aria-label="Mandor enquiries chat"
      data-lenis-prevent
      onKeyDown={(event) => event.key === 'Escape' && onClose()}
    >
      <Top>
        <WaveMark />
        <div>
          <h2>Mandor enquiries</h2>
          <p>Saul, AI assistant</p>
        </div>
        <button type="button" onClick={onClose} aria-label="Close chat">×</button>
      </Top>
      <Log ref={log} aria-live="polite">
        {messages.map(({ id, text, mine, emailUrl }) => (
          <Bubble key={id} $mine={mine}>
            {text}
            {emailUrl && <>{'\n'}<a href={emailUrl}>Email {SALES_EMAIL}</a></>}
          </Bubble>
        ))}
        {typing && <Bubble aria-label="Saul is typing">•••</Bubble>}
        {!typing && latest.form && <LeadForm key={latest.id} onSubmit={handleLead} />}
        {!typing && latest.chips && (
          <Chips>
            {CHIPS.map(({ label, query }) => (
              <button key={label} type="button" onClick={() => ask(label, query)}>{label}</button>
            ))}
          </Chips>
        )}
      </Log>
      <Composer onSubmit={handleSend}>
        <input ref={input} aria-label="Message" autoComplete="off" placeholder="Ask about Paras Darshan…" />
        <button>Send</button>
      </Composer>
      <Powered>AI assistant powered by callSaul</Powered>
    </Panel>
  )
}
