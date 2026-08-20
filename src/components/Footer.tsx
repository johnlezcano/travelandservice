import Link from 'next/link'
import { Icon } from './Icon'
import { siteConfig, type Lang } from '@/content/site'
import { whatsappLink } from '@/lib/links'

export function Footer({ lang }: { lang: Lang }) {
  const es = lang === 'es'
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div className="footer-brand">
        <div className="brand brand-footer"><img className="brand-logo footer-logo" src="/logo.svg" alt="Travel & Service"/></div>
        <p>{es ? 'Somos tus cómplices al viajar. Viajes internacionales, grupos, visas y transporte especial desde Medellín.' : 'Your travel partner for international trips, groups, visas and special transport from Medellín.'}</p>
        <div className="social-links">
          <a href={`https://instagram.com/${siteConfig.instagram}`} target="_blank" rel="noreferrer"><Icon name="instagram"/> Instagram</a>
          <a href={whatsappLink(es ? 'Hola, quiero información de Travel & Service.' : 'Hello, I would like information from Travel & Service.')} target="_blank" rel="noreferrer"><Icon name="whatsapp"/> WhatsApp</a>
        </div>
      </div>
      <div><h3>{es ? 'Servicios' : 'Services'}</h3><Link href={es ? '/viajes' : '/en/travel'}>{es ? 'Viajes' : 'Travel'}</Link><Link href={es ? '/viajes-grupales' : '/en/group-travel'}>{es ? 'Viajes grupales' : 'Group travel'}</Link><Link href={es ? '/visas' : '/en/visas'}>{es ? 'Visas' : 'Visas'}</Link><Link href={es ? '/transporte-especial' : '/en/special-transport'}>{es ? 'Transporte especial' : 'Special transport'}</Link></div>
      <div><h3>{es ? 'Contacto' : 'Contact'}</h3><p>{siteConfig.phone}</p><p>{siteConfig.address}</p><Link href={es ? '/contacto' : '/en/contact'}>{es ? 'Cotizar / Contactar' : 'Quote / Contact'}</Link><Link href={es ? '/realizar-pago' : '/en/payment'}>{es ? 'Realizar un pago' : 'Make a payment'}</Link></div>
      <div><h3>{es ? 'Información' : 'Information'}</h3><Link href={es ? '/nosotros' : '/en/about'}>{es ? 'Nosotros' : 'About'}</Link><Link href={es ? '/preguntas-frecuentes' : '/en/faq'}>FAQ</Link><Link href={es ? '/politica-de-privacidad' : '/en/privacy'}>{es ? 'Privacidad' : 'Privacy'}</Link><Link href={es ? '/terminos-y-condiciones' : '/en/terms'}>{es ? 'Términos' : 'Terms'}</Link></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.legalName}</span><span>{es ? 'Bello, Antioquia · Colombia' : 'Bello, Antioquia · Colombia'}</span></div>
  </footer>
}
