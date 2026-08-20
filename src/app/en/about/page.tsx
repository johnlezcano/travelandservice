import { AboutPage } from '@/components/AboutPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'About us',description:'Meet Travel & Service, a travel agency based in Bello serving Medellín and the metro area.',path:'/en/about',englishPath:'/en/about',spanishPath:'/nosotros'})
export default function Page(){return <AboutPage lang="en"/>}
