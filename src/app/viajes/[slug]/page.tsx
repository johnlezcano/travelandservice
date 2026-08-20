import { TripPage } from '@/components/TripPage'
import { getTrip, getTrips } from '@/lib/trips'
import { pageMetadata } from '@/lib/metadata'
export async function generateStaticParams(){ const trips=await getTrips(); return trips.map((t)=>({slug:t.slug})) }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; const t=await getTrip(slug); return t ? pageMetadata({lang:'es',title:t.titleEs,description:t.summaryEs,path:`/viajes/${slug}`,englishPath:`/en/trips/${slug}`,spanishPath:`/viajes/${slug}`}) : {} }
export default async function Page({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; return <TripPage lang="es" slug={slug}/> }
