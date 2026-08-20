import { siteConfig, type Lang } from '@/content/site'

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`
}

export function languageAlternate(pathname: string, lang: Lang) {
  if (lang === 'es') {
    if (pathname === '/') return '/en'
    const map: Record<string, string> = {
      '/viajes': '/en/travel',
      '/viajes-grupales': '/en/group-travel',
      '/visas': '/en/visas',
      '/transporte-especial': '/en/special-transport',
      '/nosotros': '/en/about',
      '/contacto': '/en/contact',
      '/preguntas-frecuentes': '/en/faq',
      '/realizar-pago': '/en/payment',
      '/politica-de-privacidad': '/en/privacy',
      '/terminos-y-condiciones': '/en/terms'
    }
    return map[pathname] || '/en'
  }
  return pathname.startsWith('/en') ? (pathname.replace(/^\/en/, '') || '/') : '/'
}
