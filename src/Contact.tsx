import { useState, type FormEvent } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Button, Icon, TextArea, TextField } from '@keenvector/kvcl'
import type { ApiError } from '@keenvector/kvcl'
import { leads } from './api'

// Who a visitor reaches without the lead form: an E.164 number, e.g. +917285082801.
export const CONTACT_PHONE = (import.meta.env.VITE_CONTACT_PHONE as string | undefined) ?? ''
export const WHATSAPP_URL = CONTACT_PHONE
  ? `https://wa.me/${CONTACT_PHONE.replace(/\D/g, '')}?text=${encodeURIComponent("Hi KeenPlaza, I'd like to open my store online.")}`
  : ''
const prettyPhone = (e164: string) => e164.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2')
/** kvcl fields carry a bottom margin for stacked forms; the lead form is a grid with its own gap. */
const FIELD = { marginBottom: 0 }
const CARD = 'grid gap-4 rounded-2xl bg-surface p-6 text-fg sm:grid-cols-2 sm:p-8'

/**
 * The number as the API wants it (E.164), or '' if it isn't one. A bare Indian mobile is the common
 * case, so 10 digits (or 0 + 10, or 91 + 10) gets +91; anything starting with + is taken as typed.
 */
function toE164(raw: string) {
  const v = raw.replace(/[\s()-]/g, '')
  if (v.startsWith('+')) return /^\+[1-9]\d{7,14}$/.test(v) ? v : ''
  const m = /^(?:0|91)?([6-9]\d{9})$/.exec(v)
  return m ? `+91${m[1]}` : ''
}

/** The contact card when there is no lead API to post to: WhatsApp and a phone call, nothing to fail. */
export function DirectContact() {
  if (!CONTACT_PHONE) return null
  return (
    <div className="rounded-2xl bg-surface p-6 text-fg sm:p-8">
      <h3 className="m-0 text-lg font-bold">Talk to a person</h3>
      <p className="mt-1 text-sm text-fg-muted">Tell us what you sell and where — we'll take it from there.</p>
      <div className="mt-5 grid gap-3">
        <Button as="a" href={WHATSAPP_URL} target="_blank" rel="noreferrer" size="lg" block icon={<Icon name="share" size={17} />}>
          Message us on WhatsApp
        </Button>
        <Button as="a" href={`tel:${CONTACT_PHONE}`} size="lg" block variant="outline" icon={<Icon name="phone" size={17} />}>
          Call {prettyPhone(CONTACT_PHONE)}
        </Button>
      </div>
    </div>
  )
}

export function LeadForm() {
  const [form, setForm] = useState({ name: '', phone: '', business: '', city: '', message: '' })
  const [touched, setTouched] = useState(false)
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const phone = toE164(form.phone)
  const clean = { name: form.name.trim(), business: form.business.trim(), city: form.city.trim(), message: form.message.trim() }
  const send = useMutation({ mutationFn: () => leads.create({ ...clean, phone }) })
  const missing = [!clean.name && 'your name', !phone && 'a WhatsApp number', !clean.business && 'your business name'].filter(Boolean) as string[]
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!missing.length) send.mutate()
  }
  if (send.isSuccess) {
    const first = clean.name.split(/\s+/)[0]
    return (
      <div className="grid justify-items-start gap-2 rounded-2xl bg-surface p-8 text-fg" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-success-soft text-success"><Icon name="check" size={26} /></span>
        <b className="kp-heading text-[28px]">Thanks{first ? `, ${first}` : ''}!</b>
        <p className="text-fg-muted">We'll call you back on WhatsApp at {phone} within a working day.</p>
      </div>
    )
  }
  const err = send.error as ApiError | null
  // A validation answer from the server is worth showing; a dropped connection or a 5xx is not ours to explain.
  const errText = err && err.status >= 400 && err.status < 500 && err.message ? err.message : "We couldn't send that just now. Check your connection and try again in a minute."
  return (
    <form className={CARD} onSubmit={submit} id="lead-form" noValidate>
      <TextField id="lead-name" label="Your name" style={FIELD} value={form.name} onChange={set('name')} required maxLength={120} autoComplete="name" />
      <TextField
        id="lead-phone"
        label="WhatsApp number"
        style={FIELD}
        type="tel"
        inputMode="tel"
        value={form.phone}
        onChange={set('phone')}
        onBlur={() => setTouched(true)}
        placeholder="98765 43210"
        required
        maxLength={20}
        autoComplete="tel"
        hint="10-digit Indian mobile. Outside India, start with + and the country code."
        error={touched && form.phone.trim() && !phone ? 'That doesn’t look like a mobile number — 10 digits, like 98765 43210.' : undefined}
      />
      <TextField id="lead-business" label="Business name" style={FIELD} value={form.business} onChange={set('business')} required maxLength={120} autoComplete="organization" />
      <TextField id="lead-city" label="City" style={FIELD} value={form.city} onChange={set('city')} maxLength={80} autoComplete="address-level2" />
      <TextArea id="lead-message" label="What do you sell? (optional)" className="sm:col-span-2" style={FIELD} rows={3} value={form.message} onChange={set('message')} maxLength={2000} />
      {send.isError ? <div className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger sm:col-span-2" role="alert">{errText}</div> : null}
      <Button type="submit" size="lg" className="sm:col-span-2" disabled={send.isPending || missing.length > 0} aria-describedby="lead-missing">
        {send.isPending ? 'Sending\u2026' : 'Request a callback'}
      </Button>
      <small id="lead-missing" className="text-sm text-fg-subtle sm:col-span-2" aria-live="polite">
        {missing.length ? `To send, add ${missing.join(', ').replace(/, ([^,]*)$/, ' and $1')}.` : 'We use your number only to call you back about KeenPlaza.'}
      </small>
    </form>
  )
}
