'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Icon } from './Icon'
import { nav, type Lang } from '@/content/site'

export function Header({ lang, alternateHref }: { lang: Lang, alternateHref: string }) {
  const [open, setOpen] = useState(false)
  const labels = lang === 'es'
    ? { quote: 'Cotizar viaje', language: 'EN', menu: 'Abrir menú' }
    : { quote: 'Request a quote', language: 'ES', menu: 'Open menu' }
  const quoteHref = lang === 'es' ? '/contacto' : '/en/contact'
  const homeHref = lang === 'es' ? '/' : '/en'

  return <header className="site-header">
    <div className="container header-inner">
      <Link className="brand" href={homeHref} aria-label="Travel & Service">
        <img className="brand-logo" src="/logo.svg" alt="Travel & Service"/>
      </Link>

      <nav className="desktop-nav" aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}>
        {nav[lang].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>

      <div className="header-actions">
        <Link className="language-toggle" href={alternateHref} aria-label={lang === 'es' ? 'Cambiar a inglés' : 'Switch to Spanish'}>{labels.language}</Link>
        <Link className="button button-small desktop-quote" href={quoteHref}>{labels.quote}</Link>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label={labels.menu} aria-expanded={open}><Icon name="menu" size={24}/></button>
      </div>
    </div>

    {open && <div className="mobile-menu-backdrop" onClick={() => setOpen(false)}>
      <div className="mobile-menu" onClick={(e) => e.stopPropagation()}>
        <div className="mobile-menu-top">
          <img className="mobile-brand-logo" src="/logo.svg" alt="Travel & Service"/>
          <button className="menu-button" onClick={() => setOpen(false)} aria-label={lang === 'es' ? 'Cerrar menú' : 'Close menu'}><Icon name="close" size={24}/></button>
        </div>
        <nav aria-label={lang === 'es' ? 'Navegación móvil' : 'Mobile navigation'}>
          {nav[lang].map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        </nav>
        <Link className="button" href={quoteHref} onClick={() => setOpen(false)}>{labels.quote}</Link>
        <Link className="mobile-language" href={alternateHref}>{lang === 'es' ? 'View this site in English' : 'Ver este sitio en español'}</Link>
      </div>
    </div>}
  </header>
}
