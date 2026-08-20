import { createHash, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'

function getNested(root: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((value, key) => (value && typeof value === 'object' ? (value as Record<string, unknown>)[key] : undefined), root)
}

export async function POST(request: Request) {
  const secret = process.env.WOMPI_EVENTS_SECRET
  if (!secret) return NextResponse.json({ error: 'Webhook is not configured' }, { status: 503 })
  const body = await request.json()
  const properties: string[] = Array.isArray(body?.signature?.properties) ? body.signature.properties : []
  const provided = String(request.headers.get('x-event-checksum') || body?.signature?.checksum || '')
  if (!properties.length || !provided || !body?.timestamp) return NextResponse.json({ error: 'Invalid event' }, { status: 400 })
  const joined = properties.map((path) => String(getNested(body.data, path) ?? '')).join('') + String(body.timestamp) + secret
  const expected = createHash('sha256').update(joined).digest('hex')
  const a = Buffer.from(expected); const b = Buffer.from(provided)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })

  console.info('Verified Wompi event', { event: body.event, data: body.data })
  if (process.env.PAYMENT_EVENT_FORWARD_URL) {
    await fetch(process.env.PAYMENT_EVENT_FORWARD_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store' }).catch(() => undefined)
  }
  return NextResponse.json({ ok: true })
}
