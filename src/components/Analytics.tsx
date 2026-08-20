'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'

export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  const [allowed, setAllowed] = useState(false)
  useEffect(() => { setAllowed(localStorage.getItem('tys-cookie-consent') === 'accepted') }, [])
  useEffect(() => {
    function update() { setAllowed(localStorage.getItem('tys-cookie-consent') === 'accepted') }
    window.addEventListener('tys-consent-change', update)
    return () => window.removeEventListener('tys-consent-change', update)
  }, [])
  if (!id || !allowed) return null
  return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive"/>
    <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{anonymize_ip:true});`}</Script>
  </>
}
