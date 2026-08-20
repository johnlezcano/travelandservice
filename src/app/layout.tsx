import type { Metadata, Viewport } from 'next'
import './globals.css'
import { siteConfig } from '@/content/site'
import { Analytics } from '@/components/Analytics'
import { CookieConsent } from '@/components/CookieConsent'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: 'Travel & Service | Agencia de viajes en Medellín', template: '%s | Travel & Service' },
  description: 'Viajes internacionales y grupales, asesoría de visas y transporte especial desde Medellín.',
  applicationName: 'Travel & Service',
  icons: { icon: '/favicon.svg' },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0d2033' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    '@context': 'https://schema.org', '@type': 'TravelAgency', name: siteConfig.legalName,
    url: siteConfig.siteUrl, telephone: siteConfig.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'Calle 23A #58-9, Cabañitas', addressLocality: 'Bello', addressRegion: 'Antioquia', addressCountry: 'CO' },
    sameAs: [`https://instagram.com/${siteConfig.instagram}`]
  }
  return <html lang="es"><body><a className="skip-link" href="#main-content">Ir al contenido</a>{children}<CookieConsent/><Analytics/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}/></body></html>
}
