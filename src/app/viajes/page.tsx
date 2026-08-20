import { TravelIndexPage } from '@/components/TravelIndexPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Viajes internacionales desde Medellín',description:'Explora viajes internacionales, circuitos y salidas grupales coordinadas por Travel & Service.',path:'/viajes',englishPath:'/en/travel',spanishPath:'/viajes'})
export default function Page(){return <TravelIndexPage lang="es"/>}
