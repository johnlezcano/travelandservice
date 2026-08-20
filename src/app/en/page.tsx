import { HomePage } from '@/components/HomePage'
import { pageMetadata } from '@/lib/metadata'
export const metadata = pageMetadata({ lang:'en', title:'Travel agency in Medellín', description:'International and group travel, visa assistance and special transportation with personal service from Medellín.', path:'/en', englishPath:'/en', spanishPath:'/' })
export default function Page(){ return <HomePage lang="en"/> }
