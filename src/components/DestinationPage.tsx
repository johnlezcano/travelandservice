import Link from 'next/link'
import { notFound } from 'next/navigation'
import { type Lang } from '@/content/site'
import { getDestinations } from '@/lib/destinations'
import { getTrips } from '@/lib/trips'
import { SiteShell } from './SiteShell'
import { VisualPanel } from './VisualPanel'
import { TripCard } from './TripCard'
import { Icon } from './Icon'

export async function DestinationPage({ lang, slug }: { lang: Lang, slug: string }) {
  const es = lang === 'es'; const destination = (await getDestinations()).find((d) => d.slug === slug); if (!destination) notFound()
  const trips = (await getTrips()).filter((t) => t.destinationSlug === slug)
  return <SiteShell lang={lang} alternateHref={es ? `/en/destinations/${slug}` : `/destinos/${slug}`} whatsappMessage={es ? `Hola, quiero información para viajar a ${destination.name}.` : `Hello, I would like information about traveling to ${destination.name}.`}>
    <section className="destination-hero"><div className="container"><VisualPanel tone={destination.tone} eyebrow={destination.eyebrow} title={destination.name} imageUrl={destination.imageUrl} className="destination-hero-visual"><p>{es ? destination.summaryEs : destination.summaryEn}</p></VisualPanel></div></section>
    <section className="section"><div className="container value-grid"><div><span className="eyebrow">{es ? 'Descubre el destino' : 'Discover the destination'}</span><h1>{es ? `Viajes a ${destination.name} desde Medellín` : `Travel to ${destination.name} from Medellín`}</h1><p>{es ? destination.summaryEs : destination.summaryEn}</p><Link className="button" href={es ? `/contacto?destino=${slug}` : `/en/contact?destination=${slug}`}>{es ? 'Cotizar este destino' : 'Quote this destination'} <Icon name="arrow" size={18}/></Link></div><ul className="highlight-list">{(es ? destination.highlightsEs : destination.highlightsEn).map((h) => <li key={h}><Icon name="check"/><span>{h}</span></li>)}</ul></div></section>
    <section className="section section-sand"><div className="container"><div className="section-heading"><div><span className="eyebrow">{es ? 'Salidas' : 'Departures'}</span><h2>{es ? `Opciones actuales para ${destination.name}` : `Current options for ${destination.name}`}</h2><p>{es ? 'Si no ves una fecha publicada, escríbenos: podemos revisar próximas salidas o diseñar otra opción.' : 'If no date is currently published, contact us. We can review upcoming departures or build another option.'}</p></div></div><div className="trip-grid">{trips.map((trip) => <TripCard key={trip.id} trip={trip} lang={lang}/>)}</div></div></section>
  </SiteShell>
}
