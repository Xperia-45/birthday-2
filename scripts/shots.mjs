import { chromium } from 'playwright'
import fs from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:5173'
const OUT = '/home/user/shots'
fs.mkdirSync(OUT, { recursive: true })

const ROUTES = [
  ['home', '/'],
  ['celebration', '/celebration'],
  ['letter', '/letter'],
  ['surprise', '/surprise'],
  ['reasons', '/reasons'],
  ['make-a-wish', '/make-a-wish'],
  ['wishes', '/wishes'],
  ['finale', '/finale'],
]

const errors = []

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 }, deviceScaleFactor: 1 })
const page = await ctx.newPage()
page.on('console', (m) => {
  if (m.type() === 'error') errors.push(`[console] ${m.text()}`)
})
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`))
page.on('requestfailed', (r) => errors.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`))

for (const [name, path] of ROUTES) {
  await page.goto(BASE + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1800)
  await page.screenshot({ path: `${OUT}/${name}-top.png` })
  await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true })
  const title = await page.title()
  const h1 = await page.locator('h1').first().textContent().catch(() => null)
  console.log(`${path.padEnd(16)} title="${title}" h1="${(h1 || '').trim().slice(0, 60)}"`)
}

console.log('\n--- errors ---')
console.log(errors.length ? errors.join('\n') : 'none')
await browser.close()
