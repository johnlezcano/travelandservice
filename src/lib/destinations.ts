import { destinations as fallbackDestinations, type Destination } from '@/content/site'
import { sanityClient, sanityConfigured } from '@/sanity/client'

const query = `*[_type == "destination" && active == true]{
  name,
  "slug": slug.current,
  summaryEs,
  summaryEn,
  highlightsEs,
  highlightsEn,
  "imageUrl": heroImage.asset->url
}`

export async function getDestinations(): Promise<Destination[]> {
  if (!sanityConfigured || !sanityClient) return fallbackDestinations
  try {
    const cms = await sanityClient.fetch<Partial<Destination>[]>(query, {}, { next: { revalidate: 120 } })
    return fallbackDestinations.map((base) => {
      const override = cms.find((item) => item.slug === base.slug)
      return override ? { ...base, ...Object.fromEntries(Object.entries(override).filter(([,v]) => v !== undefined && v !== null && v !== '')) } : base
    })
  } catch { return fallbackDestinations }
}
