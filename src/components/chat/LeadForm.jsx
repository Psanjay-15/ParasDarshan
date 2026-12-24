import { CHAT_ENDPOINT } from '../../lib/chat'
import Button from '../ui/Button'
import { Form } from './Chat.styles'

const INTERESTS = ['1 BHK', '2 BHK', '3 BHK', '2+2 Jodi', 'Commercial', 'Site visit']

export default function LeadForm({ onSubmit }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onSubmit({
      name: data.get('name').trim(),
      phone: data.get('phone').trim(),
      interest: data.get('interest'),
      consent: data.get('consent') === 'on',
    })
  }

  return (
    <Form onSubmit={handleSubmit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>
        Mobile number
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          pattern="[0-9+ ]{10,15}"
          title="10 to 15 digits; spaces and + are fine"
        />
      </label>
      <label>
        Interested in
        <select name="interest" defaultValue="">
          <option value="">Not sure yet</option>
          {INTERESTS.map((interest) => <option key={interest}>{interest}</option>)}
        </select>
      </label>
      <label className="consent">
        <input type="checkbox" name="consent" required />
        I agree to be contacted by Mandor Group about Paras Darshan by call or WhatsApp.
      </label>
      <Button $look="dark">{CHAT_ENDPOINT ? 'Request a call back' : 'Email my details'}</Button>
    </Form>
  )
}
