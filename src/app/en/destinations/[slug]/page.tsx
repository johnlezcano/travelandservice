import { DestinationPage } from '@/components/DestinationPage'
import { destinations } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'

export function generateStaticParams(){ return destinations.map((d)=>({slug:d.slug})) }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; const d=destinations.find((x)=>x.slug===slug); return d ? pageMetadata({lang:'en',title:`Travel to ${d.name} from Medellín`,description:d.summaryEn,path:`/en/destinations/${slug}`,englishPath:`/en/destinations/${slug}`,spanishPath:`/destinos/${slug}`}) : {} }
export default async function Page({params}:{params:Promise<{slug:string}>}){ const {slug}=await params; return <DestinationPage lang="en" slug={slug}/> }
