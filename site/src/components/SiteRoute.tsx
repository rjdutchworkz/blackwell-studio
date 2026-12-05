import { createContext, useContext, type ReactNode } from 'react'
import type { RouteId } from '../lib/routes'

const SiteRouteContext = createContext<RouteId>('home')

export function SiteRouteProvider({ route, children }: { route: RouteId; children: ReactNode }) {
  return <SiteRouteContext.Provider value={route}>{children}</SiteRouteContext.Provider>
}

export function useSiteRoute() {
  return useContext(SiteRouteContext)
}
