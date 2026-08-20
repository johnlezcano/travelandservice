import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const publicKey = process.env.WOMPI_PUBLIC_KEY
  if (!publicKey) return NextResponse.json({ error: 'Payment verification is not configured' }, { status: 503 })
  const id = new URL(request.url).searchParams.get('id')
  if (!id || !/^[A-Za-z0-9_-]{5,120}$/.test(id)) return NextResponse.json({ error: 'Invalid transaction id' }, { status: 400 })
  const apiBase = publicKey.startsWith('pub_test_') ? 'https://sandbox.wompi.co/v1' : 'https://production.wompi.co/v1'
  const response = await fetch(`${apiBase}/transactions/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${publicKey}` }, cache: 'no-store' })
  if (!response.ok) return NextResponse.json({ error: 'Unable to verify transaction' }, { status: 502 })
  const json = await response.json(); const tx = json.data || {}
  return NextResponse.json({ status: tx.status, reference: tx.reference, amount: tx.amount_in_cents, message: tx.status_message })
}
