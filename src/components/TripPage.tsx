import { notFound } from 'next/navigation'
import type { Lang } from '@/content/site'
import { destinations } from '@/content/site'
import { getTrip } from '@/lib/trips'
import { formatPrice, formatTripDate } from '@/lib/format'
import { SiteShell } from './SiteShell'
import { VisualPanel } from './VisualPanel'
import { LeadForm } from './LeadForm'
import { Icon } from './Icon'

export async function TripPage({ lang, slug }: { lang: Lang, slug: string }) {
  const es = lang === 'es'; const trip = await getTrip(slug); if (!trip) notFound()
  const destination = destinations.find((d) => d.slug === trip.destinationSlug)
  const title = es ? trip.titleEs : trip.titleEn || trip.titleEs
  const summary = es ? trip.summaryEs : trip.summaryEn || trip.summaryEs
  const inclusions = es ? trip.inclusionsEs : trip.inclusionsEn
  return <SiteShell lang={lang} alternateHref={es ? `/en/trips/${slug}` : `/viajes/${slug}`} whatsappMessage={es ? `Hola, estoy interesado en ${title}.` : `Hello, I am interested in ${title}.`}>
    <section className="trip-detail-hero"><div className="container trip-detail-grid"><VisualPanel tone={destination?.tone || 'ocean'} eyebrow={destination?.eyebrow} title={destination?.name || title} imageUrl={trip.imageUrl} className="trip-detail-visual"/><div className="trip-detail-copy"><span className="eyebrow">{trip.groupTrip ? (es ? 'Viaje grupal' : 'Group trip') : (es ? 'Viaje internacional' : 'International trip')}</span><h1>{title}</h1><p>{summary}</p><div className="trip-facts"><div><small>{es ? 'Salida' : 'Departure'}</small><strong>{formatTripDate(trip.departureDate, lang)}</strong></div><div><small>{es ? 'Duración' : 'Duration'}</small><strong>{trip.durationDays ? `${trip.durationDays} ${es ? 'días' : 'days'}` : (es ? 'Consultar' : 'Ask us')}</strong></div><div><small>{es ? 'Tarifa' : 'Price'}</small><strong>{formatPrice(trip, lang)}</strong></div></div><a className="button" href="#cotizar">{es ? 'Quiero esta salida' : 'I want this departure'} <Icon name="arrow" size={18}/></a></div></div></section>
    <section className="section"><div className="container value-grid"><div><span className="eyebrow">{es ? 'Lo importante' : 'What matters'}</span><h2>{es ? 'Un viaje coordinado alrededor del grupo.' : 'A trip coordinated around the group.'}</h2><p>{es ? 'La disponibilidad, itinerario final y tarifa se confirman con tu asesor. Esto evita publicar información vencida cuando las aerolíneas, hoteles o fechas cambian.' : 'Availability, final itinerary and pricing are confirmed with your advisor. This prevents stale information when airlines, hotels or dates change.'}</p></div><ul className="highlight-list">{(inclusions || []).map((item) => <li key={item}><Icon name="check"/><span>{item}</span></li>)}</ul></div></section>
    <section className="section section-sand" id="cotizar"><div className="container form-section"><div><span className="eyebrow">{es ? 'Cotiza esta salida' : 'Quote this departure'}</span><h2>{es ? `Hablemos de ${destination?.name || title}` : `Let’s talk about ${destination?.name || title}`}</h2><p>{es ? 'En el mensaje indícanos cuántas personas viajan y cualquier necesidad especial del grupo.' : 'Tell us how many people are traveling and any special group requirements.'}</p></div><LeadForm lang={lang} variant="travel"/></div></section>
  </SiteShell>
}
