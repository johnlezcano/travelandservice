import type { MetadataRoute } from 'next'
import { destinations, siteConfig } from '@/content/site'
import { getTrips } from '@/lib/trips'
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
  const base=siteConfig.siteUrl.replace(/\/$/,''); const now=new Date()
  const staticPaths=['/','/viajes','/viajes-grupales','/visas','/transporte-especial','/nosotros','/contacto','/preguntas-frecuentes','/politica-de-privacidad','/terminos-y-condiciones','/en','/en/travel','/en/group-travel','/en/visas','/en/special-transport','/en/about','/en/contact','/en/faq','/en/privacy','/en/terms']
  const items:MetadataRoute.Sitemap=staticPaths.map((path)=>({url:`${base}${path}`,lastModified:now,changeFrequency:path.includes('viajes')||path.includes('travel')?'weekly':'monthly',priority:path==='/'||path==='/en'?1:.7}))
  destinations.forEach((d)=>{items.push({url:`${base}/destinos/${d.slug}`,lastModified:now,changeFrequency:'monthly',priority:.75},{url:`${base}/en/destinations/${d.slug}`,lastModified:now,changeFrequency:'monthly',priority:.65})})
  const trips=await getTrips(); trips.forEach((t)=>{items.push({url:`${base}/viajes/${t.slug}`,lastModified:now,changeFrequency:'weekly',priority:.8},{url:`${base}/en/trips/${t.slug}`,lastModified:now,changeFrequency:'weekly',priority:.7})})
  return items
}
