import { TravelIndexPage } from '@/components/TravelIndexPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'International travel from Medellín',description:'Explore international trips, tours and group departures coordinated by Travel & Service.',path:'/en/travel',englishPath:'/en/travel',spanishPath:'/viajes'})
export default function Page(){return <TravelIndexPage lang="en"/>}
