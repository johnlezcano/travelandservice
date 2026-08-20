import { createHash, randomBytes } from 'node:crypto'
import { NextResponse } from 'next/server'

function cleanRef(value: string) { return value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 60) }

export async function POST(request: Request) {
  const publicKey = process.env.WOMPI_PUBLIC_KEY
  const integritySecret = process.env.WOMPI_INTEGRITY_SECRET
  if (!publicKey || !integritySecret) return NextResponse.json({ error: 'Online payment is not configured' }, { status: 503 })

  let body: Record<string, unknown>
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }) }
  const baseRef = cleanRef(String(body.reservationRef || ''))
  const amount = Number(String(body.amount || '').replace(/\D/g, ''))
  const email = String(body.email || '').trim(); const name = String(body.name || '').trim(); const phone = String(body.phone || '').trim()
  if (!baseRef || !Number.isFinite(amount) || amount < 1000 || amount > 500000000 || !email || !name || !phone) return NextResponse.json({ error: 'Invalid payment data' }, { status: 400 })

  const amountInCents = Math.round(amount * 100)
  const unique = `${Date.now().toString(36)}${randomBytes(2).toString('hex')}`.toUpperCase()
  const reference = `${baseRef}-${unique}`
  const currency = 'COP'
  const integrity = createHash('sha256').update(`${reference}${amountInCents}${currency}${integritySecret}`).digest('hex')
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.travelandservice.com.co'
  const language = String(body.language || 'es')
  const redirectUrl = new URL(language === 'en' ? '/en/payments/result' : '/pagos/respuesta', siteUrl).toString()
  const params = new URLSearchParams({
    'public-key': publicKey,
    'currency': currency,
    'amount-in-cents': String(amountInCents),
    'reference': reference,
    'signature:integrity': integrity,
    'redirect-url': redirectUrl,
    'customer-data:email': email,
    'customer-data:full-name': name,
    'customer-data:phone-number': phone.replace(/\D/g, '').slice(-10),
    'customer-data:phone-number-prefix': '+57'
  })
  return NextResponse.json({ checkoutUrl: `https://checkout.wompi.co/p/?${params.toString()}`, reference })
}
