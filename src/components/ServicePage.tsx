import Link from 'next/link'
import type { Lang } from '@/content/site'
import { services } from '@/content/site'
import { SiteShell } from './SiteShell'
import { Icon } from './Icon'
import { LeadForm, type LeadVariant } from './LeadForm'
import { VisualPanel } from './VisualPanel'

type ServiceKey = keyof typeof services

const setup: Record<ServiceKey, { icon: 'plane'|'users'|'passport'|'car', tone: string, variant: LeadVariant, esPath: string, enPath: string }> = {
  travel: { icon: 'plane', tone: 'coast', variant: 'travel', esPath: '/viajes', enPath: '/en/travel' },
  groups: { icon: 'users', tone: 'group', variant: 'groups', esPath: '/viajes-grupales', enPath: '/en/group-travel' },
  visas: { icon: 'passport', tone: 'visa', variant: 'visas', esPath: '/visas', enPath: '/en/visas' },
  transport: { icon: 'car', tone: 'night', variant: 'transport', esPath: '/transporte-especial', enPath: '/en/special-transport' }
}

export function ServicePage({ lang, service }: { lang: Lang, service: ServiceKey }) {
  const es = lang === 'es'; const copy = services[service][lang]; const cfg = setup[service]
  const alternateHref = es ? cfg.enPath : cfg.esPath
  const whats = service === 'groups' ? (es ? 'Hola, quiero organizar un viaje grupal.' : 'Hello, I want to organize a group trip.') : service === 'visas' ? (es ? 'Hola, quiero asesoría para una visa.' : 'Hello, I want visa assistance.') : service === 'transport' ? (es ? 'Hola, necesito cotizar transporte especial.' : 'Hello, I need a special transport quote.') : (es ? 'Hola, quiero cotizar un viaje.' : 'Hello, I want a travel quote.')
  const detailCopy: Record<ServiceKey, { es: string[], en: string[] }> = {
    travel: { es: ['Viajes internacionales y circuitos', 'Vacaciones para parejas y familias', 'Cruceros y experiencias especiales', 'Coordinación de tiquetes, hoteles y actividades'], en: ['International trips and tours', 'Vacations for couples and families', 'Cruises and special experiences', 'Coordination of flights, hotels and activities'] },
    groups: { es: ['Iglesias y comunidades', 'Grupos de jubilados y asociaciones', 'Familias y grupos de amigos', 'Empresas y grupos corporativos'], en: ['Churches and communities', 'Retiree groups and associations', 'Families and groups of friends', 'Companies and corporate groups'] },
    visas: { es: ['Visa de turismo para Estados Unidos', 'Procesos para otros destinos según el caso', 'Organización de documentación', 'Preparación y acompañamiento'], en: ['U.S. visitor visa assistance', 'Other destinations depending on the case', 'Document organization', 'Preparation and guidance'] },
    transport: { es: ['Traslados aeropuerto–hotel', 'Vehículos ejecutivos con conductor', 'Vans, buses y flotas para grupos', 'Vehículos blindados bajo solicitud'], en: ['Airport–hotel transfers', 'Chauffeured executive vehicles', 'Vans, buses and fleets for groups', 'Armored vehicles on request'] }
  }

  return <SiteShell lang={lang} alternateHref={alternateHref} whatsappMessage={whats}>
    <section className="page-hero"><div className="container page-hero-grid"><div><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}</h1><p className="hero-lead">{copy.lead}</p><div className="hero-actions"><a className="button" href="#cotizar">{copy.cta} <Icon name="arrow" size={18}/></a><Link className="button button-ghost" href={es ? '/contacto' : '/en/contact'}>{es ? 'Hablar con un asesor' : 'Talk to an advisor'}</Link></div></div><VisualPanel tone={cfg.tone} eyebrow={copy.eyebrow} title={service === 'groups' ? (es ? 'Viajar juntos, sin cargar con todo.' : 'Travel together, without carrying all the logistics.') : service === 'visas' ? (es ? 'Un proceso más claro, paso a paso.' : 'A clearer process, step by step.') : service === 'transport' ? (es ? 'La movilidad que tu viaje requiere.' : 'The mobility your trip requires.') : (es ? 'Diseñado alrededor de tu viaje.' : 'Built around your trip.')} className="page-visual"/></div></section>
    <section className="section"><div className="container value-grid"><div><span className="eyebrow">{es ? 'Qué hacemos' : 'What we do'}</span><h2>{es ? 'Coordinación real, no solo una reserva.' : 'Real coordination, not just a booking.'}</h2><p>{service === 'groups' ? (es ? 'El valor está en centralizar muchas piezas para muchas personas. Por eso un asesor acompaña al organizador y ayuda a mantener todo claro.' : 'The value is in centralizing many moving pieces for many people. One advisor supports the organizer and keeps everything clear.') : service === 'visas' ? (es ? 'Te ayudamos a entender el proceso y a preparar la información de forma organizada. No vendemos garantías de aprobación.' : 'We help you understand the process and prepare information in an organized way. We do not sell approval guarantees.') : service === 'transport' ? (es ? 'No todos los traslados son iguales. Buscamos el tipo de vehículo, capacidad, nivel de servicio y requerimientos de seguridad adecuados.' : 'Not every transfer is the same. We source the right vehicle type, capacity, service level and security requirements.') : (es ? 'Un asesor entiende tu idea y coordina los servicios necesarios para convertirla en un viaje viable y bien organizado.' : 'An advisor understands your idea and coordinates the services needed to turn it into a viable, well-organized trip.')}</p></div><div className="bullet-panels">{detailCopy[service][lang].map((item, i) => <div key={item}><span>{String(i + 1).padStart(2,'0')}</span><strong>{item}</strong></div>)}</div></div></section>
    <section className="section section-sand"><div className="container benefits-grid"><div><Icon name="shield" size={28}/><h3>{es ? 'Atención personal' : 'Personal service'}</h3><p>{es ? 'Un contacto humano para ayudarte a tomar decisiones y resolver dudas.' : 'A real person to help you make decisions and answer questions.'}</p></div><div><Icon name="map" size={28}/><h3>{es ? 'Conocimiento local' : 'Local knowledge'}</h3><p>{es ? 'Atención desde Medellín y oficina física en Bello.' : 'Service from Medellín with a physical office in Bello.'}</p></div><div><Icon name="check" size={28}/><h3>{es ? 'Soluciones a la medida' : 'Tailored solutions'}</h3><p>{es ? 'El servicio se adapta al viaje, grupo o necesidad; no al revés.' : 'The service adapts to the trip, group or requirement — not the other way around.'}</p></div></div></section>
    <section className="section" id="cotizar"><div className="container form-section"><div><span className="eyebrow">{es ? 'Hablemos' : 'Let’s talk'}</span><h2>{copy.cta}</h2><p>{es ? 'Déjanos tus datos y un resumen de lo que necesitas. Mientras más contexto nos des, mejor podremos orientarte.' : 'Leave your details and a short summary of what you need. The more context you provide, the better we can guide you.'}</p></div><LeadForm lang={lang} variant={cfg.variant}/></div></section>
  </SiteShell>
}
