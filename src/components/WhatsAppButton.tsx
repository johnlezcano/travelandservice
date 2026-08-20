import { Icon } from './Icon'
import type { Lang } from '@/content/site'
import { whatsappLink } from '@/lib/links'

export function WhatsAppButton({ lang, message }: { lang: Lang, message?: string }) {
  const text = message || (lang === 'es' ? 'Hola, quiero información sobre sus servicios.' : 'Hello, I would like information about your services.')
  return <a className="whatsapp-float" href={whatsappLink(text)} target="_blank" rel="noreferrer" aria-label={lang === 'es' ? 'Hablar por WhatsApp' : 'Chat on WhatsApp'}><Icon name="whatsapp" size={25}/><span>WhatsApp</span></a>
}
