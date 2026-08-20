import { FaqPage } from '@/components/FaqPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Preguntas frecuentes',description:'Preguntas frecuentes sobre viajes, grupos, visas, transporte especial y pagos.',path:'/preguntas-frecuentes',englishPath:'/en/faq',spanishPath:'/preguntas-frecuentes'})
export default function Page(){return <FaqPage lang="es"/>}
