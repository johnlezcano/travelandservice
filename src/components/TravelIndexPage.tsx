import Link from 'next/link'
import type { Lang } from '@/content/site'
import { getDestinations } from '@/lib/destinations'
import { getTrips } from '@/lib/trips'
import { SiteShell } from './SiteShell'
import { TripCard } from './TripCard'
import { VisualPanel } from './VisualPanel'
import { Icon } from './Icon'

export async function TravelIndexPage({ lang }: { lang: Lang }) {
  const es = lang === 'es'; const [trips, destinations] = await Promise.all([getTrips(), getDestinations()])
  return <SiteShell lang={lang} alternateHref={es ? '/en/travel' : '/viajes'} whatsappMessage={es ? 'Hola, quiero cotizar un viaje internacional.' : 'Hello, I want to quote an international trip.'}>
    <section className="page-hero"><div className="container page-hero-grid"><div><span className="eyebrow">{es ? 'Viajes internacionales' : 'International travel'}</span><h1>{es ? 'Destinos que inspiran. Logística que sí funciona.' : 'Inspiring destinations. Logistics that actually works.'}</h1><p className="hero-lead">{es ? 'Explora destinos y salidas. Si no encuentras exactamente lo que buscas, un asesor puede ayudarte a armar otra opción.' : 'Explore destinations and departures. If you do not see exactly what you need, an advisor can help build another option.'}</p></div><VisualPanel tone="coast" eyebrow={es ? 'Medellín → El mundo' : 'Medellín → The world'} title={es ? 'Viaja con alguien que coordina los detalles.' : 'Travel with someone coordinating the details.'}/></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">{es ? 'Salidas y paquetes' : 'Departures and packages'}</span><h2>{es ? 'Opciones activas' : 'Active options'}</h2><p>{es ? 'Actualizamos salidas, fechas y tarifas con frecuencia para mostrarte opciones vigentes.' : 'We update departures, dates and prices frequently so you can focus on current options.'}</p></div></div><div className="trip-grid">{trips.map((trip) => <TripCard key={trip.id} trip={trip} lang={lang}/>)}</div></div></section>
    <section className="section section-sand"><div className="container"><div className="section-heading"><div><span className="eyebrow">{es ? 'Guías de destino' : 'Destination guides'}</span><h2>{es ? 'Empieza por el lugar que quieres conocer' : 'Start with the place you want to discover'}</h2></div></div><div className="destination-grid">{destinations.map((d) => <Link key={d.slug} href={es ? `/destinos/${d.slug}` : `/en/destinations/${d.slug}`} className="destination-card"><VisualPanel tone={d.tone} eyebrow={d.eyebrow} title={d.name} imageUrl={d.imageUrl}/><div className="destination-card-copy"><p>{es ? d.summaryEs : d.summaryEn}</p><span>{es ? 'Explorar' : 'Explore'} <Icon name="arrow" size={16}/></span></div></Link>)}</div></div></section>
  </SiteShell>
}
