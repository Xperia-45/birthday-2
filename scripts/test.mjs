import { chromium } from 'playwright'
import fs from 'node:fs'

const BASE = process.env.BASE || 'http://localhost:5173'
const OUT = '/home/user/shots'
fs.mkdirSync(OUT, { recursive: true })

const results = []
const errors = []
const ok = (name, extra = '') => results.push(`PASS  ${name}${extra ? ' — ' + extra : ''}`)
const fail = (name, extra = '') => results.push(`FAIL  ${name}${extra ? ' — ' + extra : ''}`)

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } })
const page = await ctx.newPage()
page.on('console', (m) => { if (m.type() === 'error') errors.push(`[console] ${m.text()}`) })
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`))
page.on('requestfailed', (r) => errors.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`))

/* ---------------------------------------------------------------- 1. nav */
const NAV = [
  ['Home', '/'],
  ['Celebration', '/celebration'],
  ['Letter', '/letter'],
  ['Surprise', '/surprise'],
  ['Reasons', '/reasons'],
  ['Wishes', '/wishes'],
  ['Finale', '/finale'],
]
await page.goto(BASE, { waitUntil: 'networkidle' })
for (const [label, path] of NAV) {
  await page.locator('.nav__link', { hasText: label }).first().click()
  await page.waitForTimeout(700)
  const url = new URL(page.url()).pathname
  url === path ? ok(`nav → ${label}`) : fail(`nav → ${label}`, `landed on ${url}`)
  const h1 = await page.locator('h1').first().textContent()
  h1 && h1.trim().length > 3 ? ok(`h1 on ${path}`) : fail(`h1 on ${path}`)
}

/* ------------------------------------------------- 2. hard refresh / deep link */
for (const [label, path] of NAV) {
  await page.goto(BASE + path, { waitUntil: 'networkidle' })
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  const h1 = (await page.locator('h1').first().textContent())?.trim()
  h1 && h1.length > 3 ? ok(`direct load + refresh ${path}`, h1.slice(0, 34)) : fail(`direct + refresh ${path}`)
}

/* -------------------------------------------------------- 3. unknown route */
await page.goto(BASE + '/not-a-real-page', { waitUntil: 'networkidle' })
const nf = (await page.locator('h1').textContent())?.trim()
nf?.includes('wandered') ? ok('404 page renders') : fail('404 page', nf)

/* ------------------------------------------------------- 4. balloon popping */
await page.goto(BASE + '/celebration', { waitUntil: 'networkidle' })
await page.waitForTimeout(800)
const balloons = page.locator('.float-balloon')
const total = await balloons.count()
total === 12 ? ok('12 balloons rendered') : fail('balloon count', String(total))
const counter0 = await page.locator('.counter-pill__num').textContent()
for (let i = 0; i < 3; i++) {
  await balloons.nth(i).click({ force: true })
  await page.waitForTimeout(250)
}
const counter3 = await page.locator('.counter-pill__num').textContent()
counter0 === '0' && counter3 === '3' ? ok('balloon counter increments', `${counter0} → ${counter3}`) : fail('balloon counter', `${counter0} → ${counter3}`)
const poppedClass = await balloons.nth(0).evaluate((el) => el.classList.contains('is-popped'))
poppedClass ? ok('balloon gets popped state') : fail('balloon popped state')
await page.waitForTimeout(400)
await page.screenshot({ path: `${OUT}/int-balloons-3.png` })
// finish the rest
for (let i = 3; i < total; i++) {
  await balloons.nth(i).click({ force: true })
  await page.waitForTimeout(90)
}
await page.waitForTimeout(1200)
const finaleVisible = await page.locator('.celebration__finale').isVisible()
finaleVisible ? ok('celebration finale panel appears when all popped') : fail('celebration finale panel')
await page.screenshot({ path: `${OUT}/int-balloons-all.png` })
// reset
await page.locator('button', { hasText: 'Blow them back up' }).click()
await page.waitForTimeout(500)
const counterReset = await page.locator('.counter-pill__num').textContent()
counterReset === '0' ? ok('balloons reset') : fail('balloon reset', counterReset)
await page.waitForTimeout(600)
const finaleGone = (await page.locator('.celebration__finale').count()) === 0
finaleGone ? ok('finale panel hides after reset') : fail('finale panel after reset')

/* ---------------------------------------------- 5. envelope open + close */
await page.goto(BASE + '/surprise', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
const env = page.locator('.envelope')
const before = await env.evaluate((el) => el.className)
await page.locator('.envelope__hit').click()
await page.waitForTimeout(1500)
const afterOpen = await env.evaluate((el) => el.className)
const readout = await page.locator('.envelope-readout').isVisible()
afterOpen.includes('is-open') ? ok('envelope opens') : fail('envelope open', before + ' → ' + afterOpen)
readout ? ok('envelope message readout appears') : fail('envelope readout')
await page.screenshot({ path: `${OUT}/int-envelope-open.png` })
await page.locator('.envelope__hit').click()
await page.waitForTimeout(1200)
const afterClose = await env.evaluate((el) => el.className)
!afterClose.includes('is-open') && (await page.locator('.envelope-readout').count()) === 0
  ? ok('envelope closes again')
  : fail('envelope close', afterClose)
await page.locator('.envelope__hit').click()
await page.waitForTimeout(900)
;(await env.evaluate((el) => el.classList.contains('is-open'))) ? ok('envelope reopens') : fail('envelope reopen')

/* ------------------------------------- 6. candles: blow out + relight */
await page.goto(BASE + '/make-a-wish', { waitUntil: 'networkidle' })
await page.waitForTimeout(600)
const candles = page.locator('.candle')
const label = page.locator('.cake-counter__label')
const l0 = await label.textContent()
await candles.nth(0).click()
await page.waitForTimeout(500)
const l1 = await label.textContent()
const c0out = await candles.nth(0).evaluate((el) => el.classList.contains('is-out'))
await candles.nth(1).click()
await page.waitForTimeout(450)
await page.screenshot({ path: `${OUT}/int-candles-2.png` })
await candles.nth(2).click()
await page.waitForTimeout(1400)
const l3 = await label.textContent()
const reveal = await page.locator('.wish-reveal').isVisible()
const revealText = reveal ? (await page.locator('.wish-reveal__title').textContent())?.trim() : ''
l0?.includes('0 of 3') && l1?.includes('1 of 3') && l3?.includes('3 of 3') ? ok('candle counter tracks state') : fail('candle counter', `${l0} / ${l1} / ${l3}`)
c0out ? ok('candle flame extinguishes') : fail('candle extinguish')
reveal && revealText === 'Your wish is waiting! ♡' ? ok('all-out reveal appears', revealText) : fail('wish reveal', revealText || 'hidden')
await page.screenshot({ path: `${OUT}/int-candles-all.png` })
await page.locator('button', { hasText: 'Relight all candles' }).click()
await page.waitForTimeout(700)
const relit = await page.locator('.cake-counter__label').textContent()
const outLeft = await page.locator('.candle.is-out').count()
relit?.includes('0 of 3') && outLeft === 0 ? ok('candles relight') : fail('candle relight', relit)
await page.waitForTimeout(900)
const revealGone = (await page.locator('.wish-reveal').count()) === 0
revealGone ? ok('wish reveal hides after relight') : fail('wish reveal after relight')
// keyboard shortcut
await page.keyboard.press('b')
await page.waitForTimeout(400)
;(await page.locator('.candle.is-out').count()) === 1 ? ok('B key blows a candle') : fail('B key')

/* -------------------------------------------------------- 7. music player */
await page.goto(BASE, { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
const audioPaused0 = await page.evaluate(() => {
  const a = document.querySelector('audio')
  return a ? a.paused : 'no-audio-el'
})
const audioPreload = await page.evaluate(() => document.querySelector('audio')?.preload)
const musicBtn = page.locator('.music-player__btn').first()
const pressed0 = await musicBtn.getAttribute('aria-pressed')
const label0 = await musicBtn.getAttribute('aria-label')
await musicBtn.click()
await page.waitForTimeout(1200)
const pressed1 = await musicBtn.getAttribute('aria-pressed')
const audioState = await page.evaluate(() => {
  const audios = [...document.querySelectorAll('audio')]
  return audios.map((a) => ({ paused: a.paused, time: a.currentTime, readyState: a.readyState, src: a.currentSrc }))
})
await page.screenshot({ path: `${OUT}/int-music-playing.png` })
await musicBtn.click()
await page.waitForTimeout(700)
const pressed2 = await musicBtn.getAttribute('aria-pressed')
const audioAfter = await page.evaluate(() => [...document.querySelectorAll('audio')].map((a) => a.paused))
pressed0 === 'false' && label0 === 'Play birthday music' && audioPaused0 === true
  ? ok('music starts paused (no autoplay)', `paused=${audioPaused0}, preload=${audioPreload}`)
  : fail('music initial state', `${pressed0} / ${label0} / paused=${audioPaused0}`)
pressed1 === 'true' ? ok('music play toggles on') : fail('music play', String(pressed1))
audioState[0]?.paused === false && audioState[0]?.time > 0 ? ok('audio element actually playing', `t=${audioState[0].time.toFixed(2)}s ready=${audioState[0].readyState}`) : fail('audio playback', JSON.stringify(audioState))
pressed2 === 'false' && audioAfter[0] === true ? ok('music pause works') : fail('music pause', `${pressed2} / ${audioAfter}`)

/* ------------------------------------------------- 8. confetti + trail fx */
await page.goto(BASE + '/finale', { waitUntil: 'networkidle' })
await page.waitForTimeout(2500)
const canvasOk = await page.evaluate(() => {
  const c = document.querySelector('canvas')
  if (!c) return 'no canvas'
  const ctx = c.getContext('2d')
  const data = ctx.getImageData(0, 0, c.width, Math.min(c.height, 400)).data
  let painted = 0
  for (let i = 3; i < data.length; i += 4) if (data[i] > 0) painted++
  return painted
})
typeof canvasOk === 'number' && canvasOk > 500 ? ok('confetti canvas paints', `${canvasOk} px`) : fail('confetti canvas', String(canvasOk))
await page.screenshot({ path: `${OUT}/int-finale-burst.png` })
const beforeClick = canvasOk
await page.locator('button', { hasText: 'One more celebration' }).click()
await page.waitForTimeout(700)
const canvasOk2 = await page.evaluate(() => {
  const c = document.querySelector('canvas')
  const ctx = c.getContext('2d')
  const data = ctx.getImageData(0, 0, c.width, Math.min(c.height, 600)).data
  let painted = 0
  for (let i = 3; i < data.length; i += 4) if (data[i] > 0) painted++
  return painted
})
canvasOk2 > 500 ? ok('celebration button fires confetti', `${beforeClick} → ${canvasOk2}`) : fail('confetti button', String(canvasOk2))

/* ------------------------------------------------------- 9. footer "next" */
await page.goto(BASE + '/letter', { waitUntil: 'networkidle' })
await page.locator('.footer__next').click()
await page.waitForTimeout(700)
const nextUrl = new URL(page.url()).pathname
nextUrl === '/surprise' ? ok('footer next-link works', nextUrl) : fail('footer next-link', nextUrl)

/* ------------------------------------ 10. home navigation cards from home */
await page.goto(BASE, { waitUntil: 'networkidle' })
const cards = page.locator('.wcard__link')
const cardCount = await cards.count()
cardCount === 6 ? ok('6 experience cards on home') : fail('experience cards', String(cardCount))
await cards.nth(4).click()
await page.waitForTimeout(700)
new URL(page.url()).pathname === '/make-a-wish' ? ok('home card navigates') : fail('home card nav', page.url())

/* ----------------------------------------------- 11. horizontal overflow */
for (const [label, path] of NAV) {
  await page.goto(BASE + path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(400)
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  overflow <= 1 ? ok(`no h-overflow ${path}`) : fail(`h-overflow ${path}`, `${overflow}px`)
}

console.log(results.join('\n'))
console.log('\nconsole/network errors:', errors.length ? '\n' + errors.join('\n') : 'none')
const failed = results.filter((r) => r.startsWith('FAIL'))
console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
await browser.close()
if (failed.length) process.exitCode = 1
