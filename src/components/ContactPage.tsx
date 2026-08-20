import type { Lang } from '@/content/site'
import { siteConfig } from '@/content/site'
import { SiteShell } from './SiteShell'
import { LeadForm } from './LeadForm'
import { Icon } from './Icon'
import { whatsappLink } from '@/lib/links'

export function ContactPage({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  return <SiteShell lang={lang} alternateHref={es ? '/en/contact' : '/contacto'}>
    <section className="page-hero page-hero-simple"><div className="container narrow"><span className="eyebrow">{es ? 'Contacto' : 'Contact'}</span><h1>{es ? 'Cuéntanos qué necesitas. Empezamos desde ahí.' : 'Tell us what you need. We will start from there.'}</h1><p className="hero-lead">{es ? 'Viajes, grupos, visas o transporte especial. Puedes escribirnos por WhatsApp o dejar la solicitud en el formulario.' : 'Travel, groups, visas or special transport. Message us on WhatsApp or send your request through the form.'}</p></div></section>
    <section className="section"><div className="container contact-grid"><div className="contact-details"><h2>{es ? 'Habla con un asesor' : 'Talk to an advisor'}</h2><a className="contact-line" href={whatsappLink(es ? 'Hola, quiero información de Travel & Service.' : 'Hello, I would like information from Travel & Service.')} target="_blank" rel="noreferrer"><span><Icon name="whatsapp"/></span><div><small>WhatsApp</small><strong>+57 300 354 9825</strong></div></a><div className="contact-line"><span><Icon name="map"/></span><div><small>{es ? 'Oficina' : 'Office'}</small><strong>{siteConfig.address}</strong></div></div><div className="contact-line"><span><Icon name="clock"/></span><div><small>{es ? 'Teléfono' : 'Phone'}</small><strong>{siteConfig.phone}</strong></div></div><a className="contact-line" href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noreferrer"><span><Icon name="instagram"/></span><div><small>Instagram</small><strong>@{siteConfig.instagram}</strong></div></a></div><LeadForm lang={lang} variant="contact"/></div></section>
  </SiteShell>
}
