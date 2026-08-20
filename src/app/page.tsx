import { HomePage } from '@/components/HomePage'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata({ lang:'es', title:'Agencia de viajes en Medellín', description:'Viajes internacionales y grupales, asesoría de visas y transporte especial con atención personalizada desde Medellín.', path:'/', englishPath:'/en', spanishPath:'/' })
export default function Page(){ return <HomePage lang="es"/> }
