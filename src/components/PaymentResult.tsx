'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import type { Lang } from '@/content/site'

export function PaymentResult({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  const params = useSearchParams()
  const id = params.get('id')
  const [state, setState] = useState<{ status: string, reference?: string, amount?: number, message?: string } | null>(null)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    let attempts = 0
    async function check() {
      attempts += 1
      try {
        const response = await fetch(`/api/wompi/status?id=${encodeURIComponent(id!)}`, { cache: 'no-store' })
        const result = await response.json()
        if (!cancelled && response.ok) {
          setState(result)
          if (result.status === 'PENDING' && attempts < 10) setTimeout(check, 1800)
        }
      } catch {}
    }
    check()
    return () => { cancelled = true }
  }, [id])

  if (!id) return <div className="status-card"><h2>{es ? 'No encontramos una transacción.' : 'No transaction found.'}</h2></div>
  if (!state) return <div className="status-card"><div className="spinner"/><h2>{es ? 'Verificando tu pago…' : 'Checking your payment…'}</h2><p>{es ? 'Consulta segura con Wompi.' : 'Secure verification with Wompi.'}</p></div>
  const approved = state.status === 'APPROVED'
  const pending = state.status === 'PENDING'
  return <div className={`status-card ${approved ? 'approved' : pending ? 'pending' : 'failed'}`}>
    <span className="status-kicker">{state.status}</span>
    <h2>{approved ? (es ? 'Pago aprobado' : 'Payment approved') : pending ? (es ? 'Pago en proceso' : 'Payment pending') : (es ? 'El pago no fue aprobado' : 'Payment was not approved')}</h2>
    <p>{approved ? (es ? 'Conserva esta confirmación y tu referencia. Tu asesor podrá validar el pago en Wompi.' : 'Keep this confirmation and reference. Your advisor can validate the payment in Wompi.') : (state.message || (es ? 'Si necesitas ayuda, contacta a tu asesor.' : 'Contact your advisor if you need help.'))}</p>
    {state.reference && <p><strong>{es ? 'Referencia:' : 'Reference:'}</strong> {state.reference}</p>}
  </div>
}
