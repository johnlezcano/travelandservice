import { ContactPage } from '@/components/ContactPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'es',title:'Contacto y cotizaciones',description:'Cotiza viajes, grupos, asesoría de visas o transporte especial con Travel & Service.',path:'/contacto',englishPath:'/en/contact',spanishPath:'/contacto'})
export default function Page(){return <ContactPage lang="es"/>}
