const fs = require('node:fs/promises')
const path = require('node:path')
const sharp = require('sharp')
const { chromium } = require(process.env.BLACKWELL_PLAYWRIGHT || 'playwright')

const output = process.argv[2]
const url = process.argv[3] || 'http://localhost:5173/'
const scale = 2
const sections = [
  ['hero', '.hero'],
  ['selected-work', '#work'],
  ['services', '#services'],
  ['package-adviser', '#adviser'],
  ['process', '#process'],
  ['faq', '#faq'],
  ['enquiry', '#quote'],
]

async function preparePage(page) {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(url, { waitUntil: 'networkidle' })
  if (await page.locator('.work-stage').count()) {
    await page.locator('.work-stage').scrollIntoViewIfNeeded()
    await page.locator('.work-track[data-ready=true]').waitFor()
    await page.getByRole('button', { name: 'Pause gallery' }).click()
    await page.locator('.work-track').evaluate((track) => {
      const animation = track.getAnimations()[0]
      if (animation) animation.currentTime = 0
    })
  }
  await returnToTop(page)
}

async function returnToTop(page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForFunction(() => {
    const header = document.querySelector('.site-header')
    return window.scrollY === 0 && !header?.classList.contains('is-condensed') && !header?.getAnimations().length
  })
}

async function cropSection(page, homepage, device, name, selector) {
  const box = await page.locator(selector).evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return { top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY }
  })
  // Crop from the completed full-page render so offscreen lazy images are already painted.
  const top = name === 'hero' ? 0 : Math.floor(box.top * scale)
  const { width } = await sharp(homepage).metadata()
  await sharp(homepage)
    .extract({ left: 0, top, width, height: Math.ceil(box.bottom * scale) - top })
    .png()
    .toFile(path.join(output, `${device}-${name}.png`))
}

async function capture() {
  if (!output) throw new Error('Provide an output folder: node scripts/capture-review.cjs <folder> [url]')
  await fs.mkdir(output, { recursive: true })
  const channel = process.env.BLACKWELL_BROWSER || (process.platform === 'win32' ? 'msedge' : undefined)
  const browser = await chromium.launch({ channel, args: ['--no-proxy-server'] })

  try {
    for (const [device, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
      const mobile = device === 'mobile'
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, isMobile: mobile, hasTouch: mobile })
      await preparePage(page)

      const homepage = await page.screenshot({
        path: path.join(output, `${device}-homepage.png`),
        fullPage: true,
        animations: 'disabled',
      })
      for (const [name, selector] of sections) {
        if (await page.locator(selector).count()) await cropSection(page, homepage, device, name, selector)
      }

      if (mobile) {
        await returnToTop(page)
        await page.getByRole('button', { name: 'Menu' }).tap()
        await page.getByRole('dialog', { name: 'Menu' }).waitFor()
        await page.screenshot({ path: path.join(output, 'mobile-navigation-open.png'), animations: 'disabled' })
      }
      await page.close()
      console.log(`Captured ${device} at ${width} × ${height} (${scale}×)`)
    }
  } finally {
    await browser.close()
  }
}

capture().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
