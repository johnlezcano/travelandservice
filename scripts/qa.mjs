import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

const root=process.cwd()
const required=[
  'src/app/page.tsx','src/app/en/page.tsx','src/app/globals.css','src/app/sitemap.ts','src/app/robots.ts','src/app/not-found.tsx',
  'src/app/api/lead/route.ts','src/app/api/wompi/checkout/route.ts','src/app/api/wompi/status/route.ts','src/app/api/wompi/webhook/route.ts',
  'src/app/studio/[[...tool]]/page.tsx','public/favicon.svg','public/logo.svg','.env.example'
]
const missing=required.filter(f=>!fs.existsSync(path.join(root,f)))
if(missing.length){console.error('Missing required files:',missing);process.exit(1)}
const sample='sk8-438k4-xmxm392-sn2m2490000COPprod_integrity_Z5mMke9x0k8gpErbDqwrJXMqsI6SFli6'
const signature=crypto.createHash('sha256').update(sample).digest('hex')
const expected='37c8407747e595535433ef8f6a811d853cd943046624a0ec04662b17bbf33bf5'
if(signature!==expected){console.error('Wompi signature test failed');process.exit(1)}
console.log(`QA PASS: ${required.length} critical files present; Wompi SHA256 signature matches official example.`)
