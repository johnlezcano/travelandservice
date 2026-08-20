import type { ReactNode } from 'react'
import type { Lang } from '@/content/site'
import { Header } from './Header'
import { Footer } from './Footer'
import { WhatsAppButton } from './WhatsAppButton'

export function SiteShell({ lang, alternateHref, children, whatsappMessage }: { lang: Lang, alternateHref: string, children: ReactNode, whatsappMessage?: string }) {
  return <>
    <Header lang={lang} alternateHref={alternateHref}/>
    <main id="main-content">{children}</main>
    <Footer lang={lang}/>
    <WhatsAppButton lang={lang} message={whatsappMessage}/>
  </>
}
