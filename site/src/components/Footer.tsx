import { footerNav } from '../content/navigation'
import { footer } from '../content/site'
import { SHOW_WORK } from '../content/work'
import { goTo } from '../lib/navigate'
import { sectionHref, sitePath } from '../lib/routes'
import { useMenu } from './MenuContext'
import { useSiteRoute } from './SiteRoute'
import { Wordmark } from './Wordmark'

const items = footerNav.filter((item) => (item.requiresWork ? SHOW_WORK : true))

export function Footer({ inert = false }: { inert?: boolean }) {
  const { setOpen } = useMenu()
  const route = useSiteRoute()
  const onHome = route === 'home'
  return (
    <footer className="site-footer" {...(inert ? { inert: true } : {})}>
      <div className="shell footer-grid">
        <a
          className="footer-brand"
          href={sitePath('/')}
          aria-label="Blackwell Studio, back to top"
          onClick={(event) => {
            if (!onHome) return
            event.preventDefault()
            setOpen(false)
            goTo('top')
          }}
        >
          <span className="brand-word">
            <Wordmark />
          </span>
        </a>
        <div className="footer-meta">
          <a href={footer.emailHref} aria-label={footer.emailAria}>
            {footer.email}
          </a>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <ul>
            {items.map((item) => (
              <li key={item.label}>
                <a
                  href={sectionHref(route, item.id)}
                  onClick={(event) => {
                    if (!onHome) return
                    event.preventDefault()
                    goTo(item.id)
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-nav legal-nav" aria-label="Legal">
          <ul>
            <li>
              <a href={sitePath('/privacy')}>Privacy</a>
            </li>
            <li>
              <a href={sitePath('/terms')}>Terms</a>
            </li>
            <li>
              <a href={`${sitePath('/terms')}#cancellation`}>Cancellation & refund</a>
            </li>
          </ul>
        </nav>
        <div className="legal">
          <span>{footer.copyright}</span>
          <span className="pending">{footer.pending}</span>
        </div>
      </div>
    </footer>
  )
}
