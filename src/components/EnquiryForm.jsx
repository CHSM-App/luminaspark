import { useState } from 'react'
import { programmes } from '../data/content'
import { submitEnquiry, whatsappEnquiryLink } from '../lib/submitEnquiry'
import Button from './ui/Button'
import Field from './ui/Field'
import Icon from './ui/Icon'

const EMPTY = { name: '', childAge: '', programme: '', mode: '', phone: '', message: '' }

// Built from the programme list, so a new programme appears here automatically.
const PROGRAMME_OPTIONS = [
  { value: '', label: 'Choose a programme' },
  ...programmes.map((programme) => ({
    value: programme.name,
    label: `${programme.name} — ${programme.level}`,
  })),
  { value: 'Not sure yet', label: 'Not sure yet' },
]

const MODES = [
  { value: '', label: 'Choose online or at the centre' },
  { value: 'Online', label: 'Online' },
  { value: 'Offline', label: 'At the centre' },
  { value: 'Either', label: 'Either — whichever has room' },
]

/** Pure validation, so it can be reasoned about and tested on its own. */
const validate = (values) => {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Enter your name so we know who to ask for.'
  }
  if (!values.childAge.trim()) {
    errors.childAge = 'Enter your child’s grade or age, so we know where to start.'
  }
  if (!values.programme) {
    errors.programme = 'Choose a programme, or “Not sure yet”.'
  }
  if (!values.mode) {
    errors.mode = 'Choose online or at the centre.'
  }
  if (!values.phone.trim()) {
    errors.phone = 'Enter a phone number we can call back.'
  } else if (!/^[+\d][\d\s-]{9,}$/.test(values.phone.trim())) {
    errors.phone = 'That does not look like a phone number we can reach.'
  }
  return errors
}

const EnquiryForm = () => {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sent | blocked
  // Held so the confirmation screen links to the exact message that was sent,
  // even after the fields are cleared.
  const [sentLink, setSentLink] = useState('')

  const update = (key) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [key]: value }))
    // Clear a field's error as soon as the person starts fixing it, rather
    // than making them submit again to find out.
    if (errors[key]) {
      setErrors((current) => {
        const next = { ...current }
        delete next[key]
        return next
      })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)

    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }

    const link = whatsappEnquiryLink(values)
    setSentLink(link)

    // Opened synchronously, inside the click that triggered it. Awaiting
    // anything first would break the user-gesture chain and get the tab
    // suppressed by popup blockers — which is exactly what we cannot afford,
    // because WhatsApp is where the enquiry actually goes.
    const opened = window.open(link, '_blank', 'noopener,noreferrer')

    // Fire-and-forget: this is the seam for a real backend later. It must not
    // gate the WhatsApp handoff, so its failure is logged, never surfaced.
    submitEnquiry(values).catch(() => {})

    setStatus(opened ? 'sent' : 'blocked')
  }

  const reset = () => {
    setValues(EMPTY)
    setSentLink('')
    setStatus('idle')
  }

  // The browser blocked the new tab. The enquiry is not lost — it is one tap
  // away behind a link the person clicks themselves, which is never blocked.
  if (status === 'blocked') {
    return (
      <div className="card p-8" role="alert">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-ink">
          <Icon name="whatsapp" className="h-6 w-6" />
        </span>
        <h3 className="mt-6 text-2xl">One more tap to send it</h3>
        <p className="prose-measure mt-3">
          Your browser stopped WhatsApp from opening on its own. Your details are ready — open
          WhatsApp and press send.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={sentLink} target="_blank" rel="noopener noreferrer" size="lg">
            <Icon name="whatsapp" className="h-5 w-5" />
            Open WhatsApp
          </Button>
          <Button variant="outline" onClick={reset}>
            Start again
          </Button>
        </div>
      </div>
    )
  }

  if (status === 'sent') {
    return (
      <div className="card p-8" role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-100 text-gold-ink">
          <Icon name="check" className="h-6 w-6" strokeWidth={2.5} />
        </span>
        <h3 className="mt-6 text-2xl">WhatsApp is open, {values.name.split(' ')[0]}</h3>
        <p className="prose-measure mt-3">
          Your enquiry is waiting there with your details filled in —{' '}
          <strong className="font-semibold text-navy">press send in WhatsApp</strong> and we will
          reply within one working day. Nothing has reached us until you do.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={sentLink} target="_blank" rel="noopener noreferrer" variant="navy">
            <Icon name="whatsapp" className="h-5 w-5" />
            Reopen WhatsApp
          </Button>
          <Button variant="outline" onClick={reset}>
            Send another enquiry
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="card p-6 sm:p-8">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="name"
          label="Your name"
          required
          autoComplete="name"
          value={values.name}
          onChange={update('name')}
          error={errors.name}
        />
        <Field
          id="childAge"
          label="Child’s grade or age"
          required
          placeholder="e.g. Grade 3, or 5 years"
          value={values.childAge}
          onChange={update('childAge')}
          error={errors.childAge}
        />
        <Field
          id="programme"
          label="Programme"
          as="select"
          required
          className="sm:col-span-2"
          options={PROGRAMME_OPTIONS}
          value={values.programme}
          onChange={update('programme')}
          error={errors.programme}
        />
        <Field
          id="mode"
          label="Preferred mode"
          as="select"
          required
          options={MODES}
          value={values.mode}
          onChange={update('mode')}
          error={errors.mode}
        />
        <Field
          id="phone"
          label="Phone number"
          type="tel"
          required
          autoComplete="tel"
          placeholder="+91"
          value={values.phone}
          onChange={update('phone')}
          error={errors.phone}
        />
        <Field
          id="message"
          label="Anything we should know?"
          as="textarea"
          className="sm:col-span-2"
          placeholder="Which subjects are difficult, what you have tried already, or times that suit you."
          value={values.message}
          onChange={update('message')}
          error={errors.message}
        />
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* shrink-0 + whitespace-nowrap: the label is short enough to sit on
            one line, and letting the flex row squeeze it looks broken. */}
        <Button type="submit" size="lg" className="shrink-0 whitespace-nowrap">
          <Icon name="whatsapp" className="h-5 w-5" />
          Send on WhatsApp
        </Button>
        {/* Says plainly what the button does before it is pressed. A button
            that opens another app without warning is a nasty surprise. */}
        <p className="text-sm text-ink-mute">
          Opens WhatsApp with your details filled in. You press send there.
        </p>
      </div>
    </form>
  )
}

export default EnquiryForm
