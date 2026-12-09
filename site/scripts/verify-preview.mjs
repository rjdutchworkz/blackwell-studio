import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const dist = new URL('../dist/', import.meta.url)
const gallery = process.env.VITE_PRIVATE_SPEC_PORTFOLIO === 'true'
for (const [file, canonical] of [['index.html', '/'], ['privacy.html', '/privacy'], ['terms.html', '/terms'], ['404.html', null]]) {
  const html = await readFile(new URL(file, dist), 'utf8')
  assert.match(html, /name="robots" content="noindex, nofollow"/)
  if (canonical) assert.ok(html.includes('rel="canonical" href="' + canonical + '"'))
  else assert.doesNotMatch(html, /rel="canonical"/)
  if (file === 'index.html') {
    assert.match(html, /id="adviser"/)
    assert.match(html, /<noscript>.*for a package recommendation\./)
    assert.equal(html.includes('id="work"'), gallery)
    assert.match(html, /<title>Blackwell Studio \| Video and static advertising<\/title>/)
  }
  if (file === 'privacy.html' || file === 'terms.html') assert.match(html, /Draft for legal review/)
}
assert.match(await readFile(new URL('robots.txt', dist), 'utf8'), /Disallow: \//)
assert.match(await readFile(new URL('_headers', dist), 'utf8'), /X-Robots-Tag: noindex, nofollow/)
await assert.rejects(access(new URL('sitemap.xml', dist)), { code: 'ENOENT' })
for (const asset of ['og.png', 'favicon.svg', 'favicon-32.png', 'apple-touch-180.png']) {
  await access(new URL(path.posix.basename(asset), dist))
}
console.log('Preview artifact checks passed (gallery ' + (gallery ? 'enabled' : 'hidden') + ')')
