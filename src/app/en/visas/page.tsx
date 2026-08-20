import { ServicePage } from '@/components/ServicePage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'Visa assistance in Medellín',description:'Guidance and organization for U.S. visa processes and other destinations. No approval guarantees.',path:'/en/visas',englishPath:'/en/visas',spanishPath:'/visas'})
export default function Page(){return <ServicePage lang="en" service="visas"/>}
