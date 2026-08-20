'use client'

import { FormEvent, useState } from 'react'
import type { Lang } from '@/content/site'

export function PaymentForm({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  const [status, setStatus] = useState<'idle'|'sending'|'error'>('idle')
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus('sending'); setError('')
    const payload = { ...Object.fromEntries(new FormData(event.currentTarget).entries()), language: lang }
    try {
      const response = await fetch('/api/wompi/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await response.json()
      if (!response.ok || !data.checkoutUrl) throw new Error(data.error || 'Payment unavailable')
      window.location.href = data.checkoutUrl
    } catch {
      setStatus('error')
      setError(es ? 'No pudimos iniciar el pago. Verifica los datos o contacta a tu asesor por WhatsApp.' : 'We could not start the payment. Check your details or contact your advisor on WhatsApp.')
    }
  }

  return <form className="lead-form payment-form" onSubmit={submit}>
    <div className="form-grid">
      <label><span>{es ? 'Referencia de reserva' : 'Booking reference'}</span><input name="reservationRef" required placeholder="TS-0000"/></label>
      <label><span>{es ? 'Valor indicado por tu asesor (COP)' : 'Amount provided by your advisor (COP)'}</span><input name="amount" required inputMode="numeric" placeholder="1500000"/></label>
      <label><span>{es ? 'Nombre completo' : 'Full name'}</span><input name="name" required autoComplete="name"/></label>
      <label><span>Email</span><input name="email" type="email" required autoComplete="email"/></label>
      <label><span>WhatsApp</span><input name="phone" required inputMode="tel" autoComplete="tel"/></label>
    </div>
    <p className="form-privacy">{es ? 'Serás enviado al checkout seguro de Wompi. Travel & Service no almacena los datos de tu tarjeta.' : 'You will be sent to Wompi’s secure checkout. Travel & Service does not store your card details.'}</p>
    <button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? (es ? 'Preparando pago…' : 'Preparing payment…') : (es ? 'Continuar a pago seguro' : 'Continue to secure payment')}</button>
    {error && <div className="form-message error" role="status">{error}</div>}
  </form>
}
