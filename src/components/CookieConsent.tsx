'use client'

import { useEffect, useState } from 'react'

export function CookieConsent() {
  const [show, setShow] = useState(false)
  useEffect(() => { if (!localStorage.getItem('tys-cookie-consent')) setShow(true) }, [])
  function choose(value: 'accepted'|'rejected') {
    localStorage.setItem('tys-cookie-consent', value); setShow(false); window.dispatchEvent(new Event('tys-consent-change'))
  }
  if (!show) return null
  return <div className="cookie-banner" role="dialog" aria-label="Preferencias de analítica"><div><strong>Privacidad primero.</strong><p>Usamos analítica opcional para entender el uso del sitio. Puedes aceptar o continuar sin analítica.</p></div><div className="cookie-actions"><button className="button button-ghost" onClick={() => choose('rejected')}>Solo necesarias</button><button className="button button-small" onClick={() => choose('accepted')}>Aceptar analítica</button></div></div>
}
