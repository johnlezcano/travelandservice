import type { Metadata } from 'next'
import { siteConfig, type Lang } from '@/content/site'

export function pageMetadata({
  lang, title, description, path, englishPath, spanishPath
}: {
  lang: Lang
  title: string
  description: string
  path: string
  englishPath?: string
  spanishPath?: string
}): Metadata {
  const canonical = new URL(path, siteConfig.siteUrl).toString()
  const es = new URL(spanishPath || (lang === 'es' ? path : '/'), siteConfig.siteUrl).toString()
  const en = new URL(englishPath || (lang === 'en' ? path : '/en'), siteConfig.siteUrl).toString()
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { 'es-CO': es, 'en': en, 'x-default': es }
    },
    openGraph: {
      type: 'website',
      locale: lang === 'es' ? 'es_CO' : 'en_US',
      siteName: siteConfig.name,
      title,
      description,
      url: canonical
    },
    twitter: { card: 'summary_large_image', title, description }
  }
}
