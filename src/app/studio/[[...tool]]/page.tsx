import { StudioClient } from './studio-client'

export const metadata = { title: 'Travel & Service CMS', robots: { index: false, follow: false } }
export default function Page() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) return <main className="studio-setup"><div><h1>Travel & Service CMS</h1><p>Sanity todavía no está conectado. Agrega NEXT_PUBLIC_SANITY_PROJECT_ID y NEXT_PUBLIC_SANITY_DATASET en Vercel y vuelve a desplegar.</p></div></main>
  return <StudioClient/>
}
