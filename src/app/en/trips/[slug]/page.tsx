import { TripPage } from '@/components/TripPage'
import { getTrip, getTrips } from '@/lib/trips'
import { pageMetadata } from '@/lib/metadata'
export async function generateStaticParams(){ const trips=await getTrips(); return trips.map((t)=>({slug:t.slug})) }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; const t=await getTrip(slug); return t ? pageMetadata({lang:'en',title:t.titleEn||t.titleEs,description:t.summaryEn||t.summaryEs,path:`/en/trips/${slug}`,englishPath:`/en/trips/${slug}`,spanishPath:`/viajes/${slug}`}) : {} }
export default async function Page({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; return <TripPage lang="en" slug={slug}/> }
