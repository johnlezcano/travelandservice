import type { Lang, Trip } from '@/content/site'

export function formatTripDate(date: string | null | undefined, lang: Lang) {
  if (!date) return lang === 'es' ? 'Próxima salida' : 'Next departure'
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
  }).format(new Date(`${date}T12:00:00Z`))
}

export function formatPrice(trip: Trip, lang: Lang) {
  if (!trip.price) return lang === 'es' ? 'Consultar tarifa' : 'Ask for pricing'
  return new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US', {
    style: 'currency', currency: trip.currency || 'COP', maximumFractionDigits: 0
  }).format(trip.price)
}
