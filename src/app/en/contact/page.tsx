import { ContactPage } from '@/components/ContactPage'; import { pageMetadata } from '@/lib/metadata'
export const metadata=pageMetadata({lang:'en',title:'Contact and quotes',description:'Request quotes for travel, groups, visa assistance or special transport with Travel & Service.',path:'/en/contact',englishPath:'/en/contact',spanishPath:'/contacto'})
export default function Page(){return <ContactPage lang="en"/>}
