const assert = require('node:assert/strict')
const { chromium } = require(process.env.BLACKWELL_PLAYWRIGHT || 'playwright')
const url = process.argv[2] || 'http://127.0.0.1:4173/'
const gallery = process.env.VITE_PRIVATE_SPEC_PORTFOLIO === 'true'
const priceMode = process.env.BLACKWELL_TEST_PRICING === 'true'

async function recommend(page, answers, expected) {
  const radios = page.locator('#adviser fieldset')
  for (const [index, choice] of answers.entries()) {
    await radios.nth(index).getByRole('radio').nth(choice).check()
  }
  await page.getByRole('button', { name: 'Reveal recommendation' }).click()
  const result = page.locator('.package-result')
  assert.equal(await result.locator('h3').textContent(), expected)
  const draft = new URL(await result.getByRole('link', { name: 'Request a quotation' }).getAttribute('href'))
  assert.equal(draft.pathname, 'sales@blackwellstudio.nl')
  assert.equal(draft.searchParams.get('subject'), expected + ' package enquiry')
  assert.match(draft.searchParams.get('body'), /Please confirm scope, availability and a quotation/)
  assert.equal(await result.locator('.package-price').count(), Number(priceMode && expected !== 'Bespoke'))
  const founding = result.getByText('Founding client offer:', { exact: false })
  assert.equal(await founding.count(), Number(priceMode && expected === 'Signature'))
}

async function testLayout(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: width < 768 ? 844 : 900 }, hasTouch: width < 768 })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  try {
    await page.goto(url)
    assert.equal(await page.locator('main h1').innerText().then(s => s.replace(/\s+/g, ' ')), 'Your brand comes first.')
    assert.equal(await page.locator('#work').count(), Number(gallery))
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    const adviser = page.locator('#adviser')
    assert.ok(await adviser.getByRole('heading', { name: 'Find your creative direction.' }).isVisible())
    const submit = adviser.getByRole('button', { name: 'Reveal recommendation' })
    await submit.click()
    assert.equal(await adviser.locator('form').evaluate(form => form.checkValidity()), false)
    assert.equal(await adviser.locator('.package-result h3').count(), 0)
    if (width === 390) {
      await page.getByRole('button', { name: 'Menu' }).click()
      await page.getByRole('dialog').getByRole('link', { name: 'Package adviser' }).click()
      await page.waitForFunction(() => document.activeElement?.id === 'adviser')
      await recommend(page, [0, 0, 0, 0], 'Essential')
      await recommend(page, [0, 0, 0, 1], 'Bespoke')
    } else {
      const standard = [
        ['Essential', 'Signature', 'Bespoke'],
        ['Signature', 'Signature', 'Bespoke'],
        ['Bespoke', 'Bespoke', 'Bespoke'],
      ]
      for (const [objective, row] of standard.entries()) {
        for (const [directions, expected] of row.entries()) {
          for (const formats of [0, 1]) {
            for (const licensing of [0, 1]) {
              await recommend(page, [objective, directions, formats, licensing], formats || licensing ? 'Bespoke' : expected)
            }
          }
        }
      }
    }
    await adviser.getByRole('button', { name: 'Reset' }).click()
    assert.equal(await adviser.locator('input:checked').count(), 0)
    assert.equal(await adviser.locator('.package-result h3').count(), 0)
    if (gallery) {
      await page.locator('.work-stage').evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
      const rail = page.locator('.work-track[data-ready=true]')
      await rail.waitFor()
      assert.equal(await rail.locator('.work-loop:not([inert]) img').count(), 12)
      assert.ok(await rail.locator('img').evaluateAll(imgs => imgs.every(img => img.complete && img.naturalWidth > 0)))
      await page.getByRole('button', { name: 'Pause gallery' }).click()
      await page.getByRole('button', { name: 'Play gallery' }).waitFor()
    }
    if (process.env.BLACKWELL_AXE) {
      await page.evaluate(require(process.env.BLACKWELL_AXE).source)
      const failures = await page.evaluate(async () => (await axe.run()).violations.map(({ id }) => id))
      assert.deepEqual(failures, [])
    }
    assert.deepEqual(errors, [])
    console.log(width + 'px browser checks passed')
  } finally { await page.close() }
}

async function main() {
  const channel = process.env.BLACKWELL_BROWSER || (process.platform === 'win32' ? 'msedge' : undefined)
  const browser = await chromium.launch({ channel, args: ['--no-proxy-server'] })
  try {
    for (const width of [1440, 390]) await testLayout(browser, width)
    const page = await browser.newPage({ javaScriptEnabled: false })
    await page.goto(url)
    assert.equal(await page.locator('#adviser form').isVisible(), false)
    const fallback = page.locator('#adviser noscript a')
    assert.ok(await fallback.isVisible())
    assert.equal(await fallback.getAttribute('href'), 'mailto:sales@blackwellstudio.nl')
    await page.close()
  } finally { await browser.close() }
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
