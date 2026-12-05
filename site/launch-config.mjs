export function readLaunch(env) {
  const requested = env.VITE_PUBLIC_LAUNCH === 'true'
  const siteUrl = String(env.VITE_SITE_URL || '').replace(/\/$/, '')
  if (requested && !/^https:\/\/[^/]+$/i.test(siteUrl)) {
    throw new Error(
      'VITE_PUBLIC_LAUNCH=true requires VITE_SITE_URL to be an https origin, for example https://blackwellstudio.nl',
    )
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
