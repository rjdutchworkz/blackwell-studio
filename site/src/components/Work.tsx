import { WORK_WIDTHS, workConcepts, workSection, type WorkConcept } from '../content/work'
import { goTo } from '../lib/navigate'

function srcSet(id: string, ext: 'avif' | 'webp') {
  const base = import.meta.env.BASE_URL
  return WORK_WIDTHS.map((width) => `${base}work/${id}-4x5-${width}.${ext} ${width}w`).join(', ')
}

function WorkExample({ concept }: { concept: WorkConcept }) {
  const sizes = concept.id === 'halvard'
    ? '(min-width: 900px) min(864px, 92vw), min(560px, calc(100vw - 40px))'
    : '(min-width: 900px) min(490px, 52vw), min(560px, calc(100vw - 40px))'
  const fallback = `${import.meta.env.BASE_URL}work/${concept.id}-4x5-720.webp`

  return (
    <figure className="work-example">
      <div className={`work-ad work-ad--${concept.id}`}>
        <p className="work-ad-brand">{concept.title}</p>
        <picture className="work-ad-photo">
          <source type="image/avif" srcSet={srcSet(concept.id, 'avif')} sizes={sizes} />
          <source type="image/webp" srcSet={srcSet(concept.id, 'webp')} sizes={sizes} />
          <img src={fallback} alt={concept.alt} width={1080} height={1350} loading="lazy" decoding="async" />
        </picture>
        <div className="work-ad-copy">
          <p className="work-ad-headline">{concept.headline}</p>
          <p>{concept.description}</p>
          <p className="work-ad-action">{concept.action} <span aria-hidden="true">→</span></p>
        </div>
      </div>
      <figcaption className="work-meta">
        <h3>{concept.title}</h3>
        <p>{concept.category}</p>
      </figcaption>
    </figure>
  )
}

function ConceptDetails({ concept }: { concept: WorkConcept }) {
  return (
    <details className="editorial-details concept-details">
      <summary aria-label={`Concept notes for ${concept.title}`}>Concept notes</summary>
      <dl>
        <dt>The challenge</dt>
        <dd>{concept.objective}</dd>
        <dt>Audience</dt>
        <dd>{concept.audience}</dd>
        <dt>The creative idea</dt>
        <dd>{concept.direction}</dd>
        <dt>The intended response</dt>
        <dd>“{concept.headline}” The ad invites readers to {concept.action.toLowerCase()}.</dd>
      </dl>
    </details>
  )
}

export function Work() {
  return (
    <section className="section on-dark" id="work" aria-labelledby="work-title" tabIndex={-1}>
      <div className="shell">
        <div className="section-head">
          <h2 id="work-title" className="h2">{workSection.title}</h2>
          <p className="quiet">{workSection.note}</p>
        </div>
        <div className="work-grid">
          {workConcepts.map((concept, index) => (
            <article className={index === 0 ? 'work-card work-feature' : 'work-card'} key={concept.id}>
              <WorkExample concept={concept} />
              <ConceptDetails concept={concept} />
            </article>
          ))}
        </div>
        <div className="work-enquiry">
          <a href="#quote" onClick={(event) => {
            event.preventDefault()
            goTo('quote')
          }}>
            Let’s create something for your brand. <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
