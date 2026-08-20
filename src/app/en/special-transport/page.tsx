import { ServicePage } from '@/components/ServicePage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'Special transportation in Medellín',description:'Airport transfers, executive transport, vans, buses, fleets and armored vehicles on request.',path:'/en/special-transport',englishPath:'/en/special-transport',spanishPath:'/transporte-especial'})
export default function Page(){return <ServicePage lang="en" service="transport"/>}
