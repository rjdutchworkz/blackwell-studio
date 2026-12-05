export type RouteId = 'home' | 'privacy' | 'terms' | 'not-found'

export function sitePath(path: string) {
  const base = import.meta.env.BASE_URL || '/'
  if (path === '/' || path === '') return base
  return `${base}${path.replace(/^\//, '')}`.replace(/([^:]\/)\/+/g, '$1')
}

export function currentPath(explicit?: string) {
  const raw = explicit ?? (typeof window === 'undefined' ? '/' : window.location.pathname)
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  let path = raw.split('?')[0]?.split('#')[0] ?? '/'
  if (base && path.startsWith(base)) path = path.slice(base.length) || '/'
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1)
  if (!path.startsWith('/')) path = `/${path}`
  return path || '/'
}

export function routeFromPath(path: string): RouteId {
  if (path === '/') return 'home'
  if (path === '/privacy') return 'privacy'
  if (path === '/terms') return 'terms'
  return 'not-found'
}

export function sectionHref(route: RouteId, id: string) {
  return route === 'home' ? `#${id}` : `${sitePath('/')}#${id}`
}
