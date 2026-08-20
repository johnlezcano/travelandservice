import { FaqPage } from '@/components/FaqPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'Frequently asked questions',description:'Frequently asked questions about travel, groups, visas, special transportation and payments.',path:'/en/faq',englishPath:'/en/faq',spanishPath:'/preguntas-frecuentes'})
export default function Page(){return <FaqPage lang="en"/>}
