import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { assetUrl, canonicalUrl, readLaunch, robotsText, sitemapXml } from '../launch-config.mjs'

const root = resolve(import.meta.dirname, '..')
const launchFile = resolve(root, 'dist/launch.json')
const launch = JSON.parse(readFileSync(launchFile, 'utf8'))
rmSync(launchFile)
if (launch.isLaunch !== readLaunch(process.env).isLaunch) {
  throw new Error('Launch flag in dist/launch.json does not match the prerender environment')
}

const { render, pageMeta } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8')
const pages = Object.entries(pageMeta).map(([path, meta]) => ({ path, ...meta, app: render(path) }))
if (launch.isLaunch) {
  const unresolved = pages.filter(({ path, app, description }) =>
    path !== '/' && (/legal-placeholder|draft-notice|requires owner\/legal review/i.test(app) || /\bdraft\b/i.test(description)),
  )
  if (unresolved.length) {
    throw new Error(`Public build blocked by draft content on ${unresolved.map(({ path }) => path).join(', ')}.`)
  }
}

function applyMeta(html, page) {
  const canon = canonicalUrl(launch, page.path)
  const image = assetUrl(launch, 'og.png')
  const robots = launch.isLaunch && !page.notFound ? 'index, follow' : 'noindex, nofollow'
  let out = html
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
  out = out.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${page.description}$2`)
  out = out.replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${page.description}$2`)
  out = out.replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${page.description}$2`)
  out = out.replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${page.title}$2`)
  out = out.replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${page.title}$2`)
  out = out.replace(/(<meta\s+name="robots"\s+content=")[^"]*(")/, `$1${robots}$2`)
  out = out.replace(/(<meta\s+property="og:image"\s+content=")[^"]*(")/, `$1${image}$2`)
  out = out.replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, `$1${image}$2`)
  out = out.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${canon}$2`)
  if (page.notFound) out = out.replace(/^\s*<link rel="canonical"[^>]+>\r?\n/m, '')
  if (launch.isLaunch && !page.notFound && !out.includes('property="og:url"')) {
    out = out.replace('</head>', `    <meta property="og:url" content="${canon}" />\n  </head>`)
  }
  return out
}

function writePage(path, html) {
  const name = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  const file = resolve(root, 'dist', name)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  console.log('Prerendered', file)
}

const notFound = { path: '/404', title: 'Page not found | Blackwell Studio', description: 'This page could not be found.', notFound: true, app: render('/404') }
for (const page of [...pages, notFound]) {
  const { path, app } = page
  let html = applyMeta(template, page)
  html = html.replace('<div id="root"></div>', `<div id="root" data-prerendered="${path}">${app}</div>`)
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, '')
  if (!html.includes(page.title) || (!page.notFound && !html.includes('rel="canonical"'))) {
    throw new Error(`Meta missing for ${path}`)
  }
  writePage(path, html)
}

writeFileSync(resolve(root, 'dist/robots.txt'), robotsText(launch))
const headers = [
  '/*',
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: DENY',
  '  Referrer-Policy: strict-origin-when-cross-origin',
  ...(!launch.isLaunch ? ['  X-Robots-Tag: noindex, nofollow'] : []),
]
writeFileSync(resolve(root, 'dist/_headers'), `${headers.join('\n')}\n`)

const sitemapFile = resolve(root, 'dist/sitemap.xml')
const sitemap = sitemapXml(launch, pages.map(({ path }) => path))
if (sitemap) {
  writeFileSync(sitemapFile, sitemap)
} else {
  rmSync(sitemapFile, { force: true })
}

console.log(launch.isLaunch ? 'Launch build: index,follow and sitemap' : 'Preview build: noindex and Disallow')
