import { NextResponse } from 'next/server'

const allowedFields = ['name','phone','email','destination','travelers','travelReason','pickup','message','language','variant'] as const

export async function POST(request: Request) {
  let body: Record<string, unknown>
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid request' }, { status: 400 }) }
  if (body.website) return NextResponse.json({ ok: true })
  const name = String(body.name || '').trim(); const phone = String(body.phone || '').trim()
  if (!name || !phone || name.length > 160 || phone.length > 80) return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })

  const clean: Record<string, string> = {}
  for (const field of allowedFields) if (body[field] != null) clean[field] = String(body[field]).slice(0, 4000)
  clean.source = 'travelandservice.com.co'
  clean.submittedAt = new Date().toISOString()

  const targets = [process.env.FORMSPREE_ENDPOINT, process.env.LEAD_WEBHOOK_URL].filter(Boolean) as string[]
  if (!targets.length) return NextResponse.json({ error: 'Lead delivery is not configured' }, { status: 503 })

  const results = await Promise.allSettled(targets.map((url) => fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(clean), cache: 'no-store'
  })))
  const delivered = results.some((result) => result.status === 'fulfilled' && result.value.ok)
  return delivered ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Unable to deliver lead' }, { status: 502 })
}
