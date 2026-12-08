export function readLaunch(env) {
  const requested = env.VITE_PUBLIC_LAUNCH === 'true'
  const siteUrl = String(env.VITE_SITE_URL || '').replace(/\/$/, '')
  const legalDraft = env.VITE_LEGAL_DRAFT !== 'false'
  if (requested && (!siteUrl.startsWith('https://') || !URL.canParse(siteUrl) || new URL(siteUrl).origin !== siteUrl)) {
    throw new Error(
      'VITE_PUBLIC_LAUNCH=true requires VITE_SITE_URL to be an https origin, for example https://blackwellstudio.nl',
    )
  }
  if (requested && legalDraft) {
    throw new Error('Public build blocked until legal review is complete and VITE_LEGAL_DRAFT=false is explicitly set.')
  }
  const rawBase = env.VITE_BASE || '/'
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
  return { isLaunch: requested, siteUrl, base }
}

export function canonicalUrl(launch, path) {
  const suffix = path === '/' ? '' : path.replace(/^\//, '')
  const relative = path === '/' ? (launch.base === '/' ? '/' : launch.base.replace(/\/$/, '')) : `${launch.base}${suffix}`
  const normalised = relative.startsWith('/') ? relative : `/${relative}`
  if (!launch.isLaunch) return normalised
  return `${launch.siteUrl}${normalised}`
}

export function assetUrl(launch, file) {
  const relative = `${launch.base}${file}`.replace(/([^:]\/)\/+/g, '$1')
  const path = relative.startsWith('/') ? relative : `/${relative}`
  if (!launch.isLaunch) return path
  return `${launch.siteUrl}${path}`
}

export function robotsText(launch) {
  return launch.isLaunch
    ? `User-agent: *\nAllow: /\n\nSitemap: ${canonicalUrl(launch, '/sitemap.xml')}\n`
    : '# Design preview. The HTML also sends noindex, nofollow.\nUser-agent: *\nDisallow: /\n'
}

export function sitemapXml(launch, paths) {
  if (!launch.isLaunch) return null
  const urls = paths.map((path) => `  <url><loc>${canonicalUrl(launch, path)}</loc></url>`).join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}
