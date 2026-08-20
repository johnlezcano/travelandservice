import { AboutPage } from '@/components/AboutPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Nosotros',description:'Conoce a Travel & Service, agencia de viajes con sede en Bello y atención para Medellín y el área metropolitana.',path:'/nosotros',englishPath:'/en/about',spanishPath:'/nosotros'})
export default function Page(){return <AboutPage lang="es"/>}
