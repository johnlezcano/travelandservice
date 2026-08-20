import Link from 'next/link'
import type { Lang, Trip } from '@/content/site'
import { destinations } from '@/content/site'
import { formatPrice, formatTripDate } from '@/lib/format'
import { Icon } from './Icon'
import { VisualPanel } from './VisualPanel'

export function TripCard({ trip, lang }: { trip: Trip, lang: Lang }) {
  const d = destinations.find((item) => item.slug === trip.destinationSlug)
  const href = lang === 'es' ? `/viajes/${trip.slug}` : `/en/trips/${trip.slug}`
  const title = lang === 'es' ? trip.titleEs : trip.titleEn || trip.titleEs
  const summary = lang === 'es' ? trip.summaryEs : trip.summaryEn || trip.summaryEs
  return <article className="trip-card">
    <VisualPanel tone={d?.tone || 'ocean'} eyebrow={d?.eyebrow} title={d?.name || title} imageUrl={trip.imageUrl}/>
    <div className="trip-card-body">
      <div className="trip-meta"><span><Icon name="clock" size={16}/>{formatTripDate(trip.departureDate, lang)}</span>{trip.groupTrip && <span><Icon name="users" size={16}/>{lang === 'es' ? 'Grupal' : 'Group'}</span>}</div>
      <h3>{title}</h3><p>{summary}</p>
      <div className="trip-card-footer"><strong>{formatPrice(trip, lang)}</strong><Link className="text-link" href={href}>{lang === 'es' ? 'Ver viaje' : 'View trip'} <Icon name="arrow" size={16}/></Link></div>
    </div>
  </article>
}
