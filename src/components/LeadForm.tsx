'use client'

import { FormEvent, useState } from 'react'
import type { Lang } from '@/content/site'

export type LeadVariant = 'travel' | 'groups' | 'visas' | 'transport' | 'contact'

export function LeadForm({ lang, variant = 'contact', compact = false }: { lang: Lang, variant?: LeadVariant, compact?: boolean }) {
  const es = lang === 'es'
  const [status, setStatus] = useState<'idle'|'sending'|'success'|'error'>('idle')
  const [message, setMessage] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending'); setMessage('')
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    try {
      const response = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, language: lang, variant }) })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(result.error || 'Submission failed')
      form.reset(); setStatus('success')
      setMessage(es ? '¡Listo! Recibimos tu solicitud. Un asesor podrá contactarte con los datos que enviaste.' : 'Done! We received your request. An advisor can follow up using the details you sent.')
    } catch {
      setStatus('error')
      setMessage(es ? 'No pudimos enviar el formulario. Escríbenos por WhatsApp o inténtalo nuevamente.' : 'We could not send the form. Please use WhatsApp or try again.')
    }
  }

  const label = variant === 'groups' ? (es ? 'Organización / grupo' : 'Organization / group') : (es ? 'Nombre completo' : 'Full name')
  const button = ({ travel: es ? 'Cotizar mi viaje' : 'Request my quote', groups: es ? 'Cotizar mi grupo' : 'Quote my group', visas: es ? 'Solicitar asesoría' : 'Request assistance', transport: es ? 'Solicitar transporte' : 'Request transport', contact: es ? 'Enviar solicitud' : 'Send request' } as const)[variant]

  return <form className={`lead-form ${compact ? 'lead-form-compact' : ''}`} onSubmit={submit}>
    <div className="form-grid">
      <label><span>{label}</span><input name="name" required autoComplete="name"/></label>
      <label><span>WhatsApp</span><input name="phone" required inputMode="tel" autoComplete="tel" placeholder="+57 300 000 0000"/></label>
      <label><span>Email</span><input name="email" type="email" autoComplete="email"/></label>
      {(variant === 'travel' || variant === 'groups') && <label><span>{es ? 'Destino de interés' : 'Destination'}</span><input name="destination" placeholder={es ? 'Ej. Turquía, Europa...' : 'e.g. Turkey, Europe...'}/></label>}
      {variant === 'groups' && <label><span>{es ? 'Número aproximado de viajeros' : 'Approx. number of travelers'}</span><input name="travelers" inputMode="numeric"/></label>}
      {variant === 'visas' && <><label><span>{es ? 'País / visa' : 'Country / visa'}</span><input name="destination" placeholder={es ? 'Ej. Estados Unidos' : 'e.g. United States'}/></label><label><span>{es ? 'Motivo del viaje' : 'Reason for travel'}</span><select name="travelReason"><option value="tourism">{es ? 'Turismo' : 'Tourism'}</option><option value="business">{es ? 'Negocios' : 'Business'}</option><option value="other">{es ? 'Otro' : 'Other'}</option></select></label></>}
      {variant === 'transport' && <><label><span>{es ? 'Recogida' : 'Pickup'}</span><input name="pickup" placeholder={es ? 'Aeropuerto, hotel, dirección...' : 'Airport, hotel, address...'}/></label><label><span>{es ? 'Pasajeros' : 'Passengers'}</span><input name="travelers" inputMode="numeric"/></label></>}
      <label className="form-wide"><span>{es ? 'Cuéntanos qué necesitas' : 'Tell us what you need'}</span><textarea name="message" rows={compact ? 3 : 5}/></label>
      <label className="hp" aria-hidden="true"><span>Website</span><input name="website" tabIndex={-1} autoComplete="off"/></label>
    </div>
    <p className="form-privacy">{es ? 'Al enviar este formulario autorizas el tratamiento de tus datos para responder esta solicitud.' : 'By submitting, you authorize us to use your information to respond to this request.'}</p>
    <button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? (es ? 'Enviando…' : 'Sending…') : button}</button>
    {message && <div className={`form-message ${status}`} role="status">{message}</div>}
  </form>
}
