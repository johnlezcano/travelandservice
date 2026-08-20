import { ServicePage } from '@/components/ServicePage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Viajes grupales desde Medellín',description:'Organización de viajes para iglesias, jubilados, familias, asociaciones, empresas y comunidades.',path:'/viajes-grupales',englishPath:'/en/group-travel',spanishPath:'/viajes-grupales'})
export default function Page(){return <ServicePage lang="es" service="groups"/>}
