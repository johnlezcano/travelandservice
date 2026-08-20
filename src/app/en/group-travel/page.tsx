import { ServicePage } from '@/components/ServicePage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'Group travel from Medellín',description:'Group travel planning for churches, retirees, families, associations, companies and communities.',path:'/en/group-travel',englishPath:'/en/group-travel',spanishPath:'/viajes-grupales'})
export default function Page(){return <ServicePage lang="en" service="groups"/>}
