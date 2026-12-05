import type { ReactNode } from 'react'
import { sitePath } from '../lib/routes'

export function LegalShell({
  title,
  showDraft,
  children,
}: {
  title: string
  showDraft: boolean
  children: ReactNode
}) {
  return (
    <article className="legal">
      {showDraft ? (
        <p className="draft-notice" role="note">
          DRAFT — not yet legally reviewed
        </p>
      ) : null}
      <h1 className="h2 legal-title">{title}</h1>
      {children}
      <p className="legal-back">
        <a href={sitePath('/')}>Back to the homepage</a>
      </p>
    </article>
  )
}

export function Placeholder({ children }: { children: string }) {
  return <span className="legal-placeholder">{children}</span>
}
