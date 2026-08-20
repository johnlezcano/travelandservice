import type { Lang } from '@/content/site'
import { SiteShell } from './SiteShell'
import { PaymentForm } from './PaymentForm'
import { Icon } from './Icon'

export function PaymentPage({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  return <SiteShell lang={lang} alternateHref={es ? '/en/payment' : '/realizar-pago'}>
    <section className="page-hero page-hero-simple"><div className="container narrow"><span className="eyebrow">{es ? 'Pagos' : 'Payments'}</span><h1>{es ? 'Realiza un pago de forma segura.' : 'Make a secure payment.'}</h1><p className="hero-lead">{es ? 'Usa únicamente la referencia y el valor que te haya indicado tu asesor de Travel & Service.' : 'Only use the reference and amount provided by your Travel & Service advisor.'}</p></div></section>
    <section className="section"><div className="container payment-grid"><div className="payment-info"><div><Icon name="shield" size={32}/><h2>{es ? 'Checkout seguro con Wompi' : 'Secure checkout with Wompi'}</h2><p>{es ? 'Tu pago continúa en el checkout oficial de Wompi. Los datos de tarjeta no pasan por los servidores de Travel & Service.' : 'Your payment continues in Wompi’s official checkout. Card data does not pass through Travel & Service servers.'}</p></div><div className="notice"><strong>{es ? 'Importante' : 'Important'}</strong><p>{es ? 'No cambies el valor de tu reserva sin hablar primero con tu asesor. Una transacción aprobada no reemplaza las condiciones específicas de tu viaje.' : 'Do not change your booking amount without speaking to your advisor first. An approved transaction does not replace the specific terms of your trip.'}</p></div></div><PaymentForm lang={lang}/></div></section>
  </SiteShell>
}
