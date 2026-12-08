import { chromium, devices } from 'playwright'
import fs from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:5173'
const OUT = '/home/user/shots/mobile'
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

const results = []
const errors = []
const browser = await chromium.launch()

for (const [deviceName, device] of [
  ['iphone', devices['iPhone 13']],
  ['small', { ...devices['iPhone SE'], viewport: { width: 360, height: 740 } }],
  ['tablet', devices['iPad Mini']],
]) {
  const ctx = await browser.newContext({ ...device })
  const page = await ctx.newPage()
  page.on('pageerror', (e) => errors.push(`[${deviceName}] ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`[${deviceName}][console] ${m.text()}`) })

  for (const [name, path] of ROUTES) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1400)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )
    if (overflow > 1) results.push(`FAIL  h-overflow ${deviceName} ${path} (${overflow}px)`)
    else results.push(`PASS  fit ${deviceName} ${path}`)
    if (deviceName === 'iphone') {
      await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false })
      await page.screenshot({ path: `${OUT}/${name}-full.png`, fullPage: true })
    }
  }

  // mobile drawer navigation
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  const burger = page.locator('.nav__burger')
  const burgerVisible = await burger.isVisible()
  if (!burgerVisible) results.push(`FAIL  burger hidden on ${deviceName}`)
  else {
    await burger.click()
    await page.waitForTimeout(600)
    const drawer = page.locator('.nav-drawer')
    const openOk = await drawer.isVisible()
    if (!openOk) results.push(`FAIL  drawer does not open on ${deviceName}`)
    else results.push(`PASS  drawer opens on ${deviceName}`)
    if (deviceName === 'iphone') await page.screenshot({ path: `${OUT}/drawer.png` })
    await page.locator('.nav-drawer__link', { hasText: 'Reasons' }).click()
    await page.waitForTimeout(900)
    const p = new URL(page.url()).pathname
    p === '/reasons' ? results.push(`PASS  drawer nav works on ${deviceName}`) : results.push(`FAIL  drawer nav ${deviceName} → ${p}`)
    const closed = (await page.locator('.nav-drawer').count()) === 0
    closed ? results.push(`PASS  drawer auto-closes on ${deviceName}`) : results.push(`FAIL  drawer auto-close ${deviceName}`)
  }

  // tap targets on the interactive pages
  await page.goto(BASE + '/make-a-wish', { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  const candleBox = await page.locator('.candle').first().boundingBox()
  candleBox && candleBox.width >= 40 && candleBox.height >= 40
    ? results.push(`PASS  candle tap target ${deviceName} ${Math.round(candleBox.width)}×${Math.round(candleBox.height)}`)
    : results.push(`FAIL  candle tap target ${deviceName} ${JSON.stringify(candleBox)}`)
  await page.locator('.candle').first().click()
  await page.waitForTimeout(500)
  const outNow = await page.locator('.candle.is-out').count()
  outNow === 1 ? results.push(`PASS  candle tap works on ${deviceName}`) : results.push(`FAIL  candle tap ${deviceName}`)

  await page.goto(BASE + '/surprise', { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  await page.locator('.envelope__hit').click()
  await page.waitForTimeout(1500)
  const opened = await page.locator('.envelope').evaluate((el) => el.classList.contains('is-open'))
  opened ? results.push(`PASS  envelope tap opens on ${deviceName}`) : results.push(`FAIL  envelope tap ${deviceName}`)
  if (deviceName === 'iphone') await page.screenshot({ path: `${OUT}/envelope-open.png` })

  await page.goto(BASE + '/celebration', { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  await page.locator('.float-balloon').first().click({ force: true })
  await page.waitForTimeout(400)
  const popped = await page.locator('.float-balloon.is-popped').count()
  popped >= 1 ? results.push(`PASS  balloon tap pops on ${deviceName}`) : results.push(`FAIL  balloon tap ${deviceName}`)

  await ctx.close()
}

console.log(results.join('\n'))
console.log('\nerrors:', errors.length ? '\n' + errors.join('\n') : 'none')
const failed = results.filter((r) => r.startsWith('FAIL'))
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
await browser.close()
if (failed.length) process.exitCode = 1
