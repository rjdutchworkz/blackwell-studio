import { sitePath } from '../lib/routes'

export function NotFoundPage() {
  return (
    <article className="legal">
      <h1 className="h2 legal-title">Page not found</h1>
      <p className="quiet">That page is not on this preview.</p>
      <p className="legal-back">
        <a href={sitePath('/')}>Back to the homepage</a>
      </p>
    </article>
  )
}
