import { useEffect } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { MenuProvider, useMenu } from './components/MenuContext'
import { NotFoundPage } from './components/NotFoundPage'
import { PreviewBanner } from './components/PreviewBanner'
import { PrivacyPage } from './components/PrivacyPage'
import { Process } from './components/Process'
import { Quote } from './components/Quote'
import { SiteRouteProvider } from './components/SiteRoute'
import { TermsPage } from './components/TermsPage'
import { Why } from './components/Why'
import { Work } from './components/Work'
import { Hero } from './components/Hero'
import { SHOW_WORK } from './content/work'
import { currentPath, routeFromPath, type RouteId } from './lib/routes'

export function App({ path }: { path?: string }) {
  const route = routeFromPath(currentPath(path))
  return (
    <SiteRouteProvider route={route}>
      <MenuProvider>
        <Frame route={route} />
      </MenuProvider>
    </SiteRouteProvider>
  )
}

function Frame({ route }: { route: RouteId }) {
  const { open } = useMenu()

  useEffect(() => {
    const onPop = () => {
      const id = location.hash.replace('#', '')
      if (!id) return
      document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  return (
    <>
      <a className="skip" href="#main" inert={open ? true : undefined}>
        Skip to content
      </a>
      <PreviewBanner inert={open} />
      <Header />
      <main id="main" tabIndex={-1} inert={open ? true : undefined} className={route === 'home' ? undefined : 'legal-main'}>
        {route === 'home' ? (
          <>
            <Hero />
            <Why />
            {SHOW_WORK ? <Work /> : null}
            <Quote />
            <Process />
            <About />
            <Contact />
          </>
        ) : null}
        {route === 'privacy' ? <PrivacyPage /> : null}
        {route === 'terms' ? <TermsPage /> : null}
        {route === 'not-found' ? <NotFoundPage /> : null}
      </main>
      <Footer inert={open} />
    </>
  )
}
