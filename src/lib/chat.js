import { FALLBACK, KNOWLEDGE } from '../data/chatKnowledge'
import { SALES_EMAIL } from '../data/project'

export const CHAT_ENDPOINT = import.meta.env.VITE_CHAT_ENDPOINT ?? ''
export const CHAT_EMBED = import.meta.env.VITE_CHAT_EMBED ?? ''

export function findAnswer(message) {
  const query = ` ${message.toLowerCase()} `
  return KNOWLEDGE.find(({ keywords }) => keywords.some((keyword) => query.includes(keyword))) ?? FALLBACK
}

/** Posts a lead to callSaul. Throws when the request fails so the UI can offer email instead. */
export async function postLead(lead) {
  const response = await fetch(CHAT_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  })
  if (!response.ok) throw new Error(`Lead endpoint answered ${response.status}`)
}

export function leadEmailUrl({ name, phone, interest }) {
  const subject = 'Paras Darshan: call back request'
  const body = [
    'Hello Mandor Group,',
    '',
    'Please call me back about Paras Darshan.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Interested in: ${interest || 'General enquiry'}`,
  ].join('\n')
  return `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export const openEmail = (url) => window.location.assign(url)
