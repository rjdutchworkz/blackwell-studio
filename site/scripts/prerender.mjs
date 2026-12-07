import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { assetUrl, canonicalUrl, readLaunch } from '../launch-config.mjs'

const root = resolve(import.meta.dirname, '..')
const launch = JSON.parse(readFileSync(resolve(root, 'dist/launch.json'), 'utf8'))
if (launch.isLaunch !== readLaunch(process.env).isLaunch) {
  throw new Error('Launch flag in dist/launch.json does not match the prerender environment')
}

const { render, pageMeta } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href)
const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8')

function applyMeta(html, page) {
  const canon = canonicalUrl(launch, page.path)
  const image = assetUrl(launch, 'og.png')
  const robots = launch.isLaunch ? 'index, follow' : 'noindex, nofollow'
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
  if (launch.isLaunch && !out.includes('property="og:url"')) {
    out = out.replace('</head>', `    <meta property="og:url" content="${canon}" />\n  </head>`)
  }
  return out
}

function writePage(path, html) {
  const file = path === '/' ? resolve(root, 'dist/index.html') : resolve(root, 'dist', path.slice(1), 'index.html')
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
  console.log('Prerendered', file)
}

for (const [path, meta] of Object.entries(pageMeta)) {
  const app = render(path)
  let html = applyMeta(template, { path, ...meta })
  html = html.replace('<div id="root"></div>', `<div id="root">${app}</div>`)
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>${app}</noscript>`)
  if (!html.includes(meta.title) || !html.includes('rel="canonical"')) {
    throw new Error(`Meta missing for ${path}`)
  }
  writePage(path, html)
}

const robots = launch.isLaunch
  ? `User-agent: *\nAllow: /\n\nSitemap: ${canonicalUrl(launch, '/sitemap.xml')}\n`
  : `# Design preview. The HTML also sends noindex, nofollow.\nUser-agent: *\nDisallow: /\n`
writeFileSync(resolve(root, 'dist/robots.txt'), robots)

const sitemapFile = resolve(root, 'dist/sitemap.xml')
if (launch.isLaunch) {
  const urls = ['/', '/privacy', '/terms'].map((path) => `  <url><loc>${canonicalUrl(launch, path)}</loc></url>`).join('\n')
  writeFileSync(
    sitemapFile,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
} else {
  rmSync(sitemapFile, { force: true })
}

console.log(launch.isLaunch ? 'Launch build: index,follow and sitemap' : 'Preview build: noindex and Disallow')
