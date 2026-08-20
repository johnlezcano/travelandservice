import { ServicePage } from '@/components/ServicePage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Asesoría de visas en Medellín',description:'Acompañamiento y organización para procesos de visa a Estados Unidos y otros destinos. Sin garantías de aprobación.',path:'/visas',englishPath:'/en/visas',spanishPath:'/visas'})
export default function Page(){return <ServicePage lang="es" service="visas"/>}
