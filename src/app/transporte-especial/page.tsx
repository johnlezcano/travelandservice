import { ServicePage } from '@/components/ServicePage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Transporte especial en Medellín',description:'Traslados de aeropuerto, transporte ejecutivo, vans, buses, flotas y vehículos blindados bajo solicitud.',path:'/transporte-especial',englishPath:'/en/special-transport',spanishPath:'/transporte-especial'})
export default function Page(){return <ServicePage lang="es" service="transport"/>}
