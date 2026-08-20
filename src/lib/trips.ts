import { fallbackTrips, type Trip } from '@/content/site'
import { sanityClient, sanityConfigured } from '@/sanity/client'

const tripQuery = `*[_type == "trip" && active == true] | order(coalesce(departureDate, "2999-12-31") asc) {
  "id": _id,
  "slug": slug.current,
  destinationSlug,
  titleEs,
  titleEn,
  summaryEs,
  summaryEn,
  departureDate,
  returnDate,
  durationDays,
  price,
  currency,
  featured,
  groupTrip,
  "imageUrl": heroImage.asset->url,
  inclusionsEs,
  inclusionsEn
}`

export async function getTrips(): Promise<Trip[]> {
  if (!sanityConfigured || !sanityClient) return fallbackTrips
  try {
    const trips = await sanityClient.fetch<Trip[]>(tripQuery, {}, { next: { revalidate: 120 } })
    const now = new Date(); now.setHours(0,0,0,0)
    return trips.filter((trip) => !trip.departureDate || new Date(`${trip.departureDate}T12:00:00Z`) >= now)
  } catch {
    return fallbackTrips
  }
}

export async function getTrip(slug: string) {
  const trips = await getTrips()
  return trips.find((trip) => trip.slug === slug)
}
