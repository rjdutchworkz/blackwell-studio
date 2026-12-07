import { quote } from '../content/site'
import { ButtonLink } from './ButtonLink'
import { Reveal } from './Reveal'

export function Quote() {
  return (
    <section className="section on-ivory" id="quote" aria-labelledby="quote-title" tabIndex={-1}>
      <div className="shell">
        <Reveal>
          <div className="section-head">
            <h2 id="quote-title" className="h2">
              {quote.title}
            </h2>
            <p className="quiet">{quote.line}</p>
          </div>
          <div className="quote-body">
            <div className="quote-included">
              <p className="label quote-label">{quote.includedLabel}</p>
              <dl className="line-list">
                {quote.included.map((item) => (
                  <div className="line-item" key={item.title}>
                    <dt>{item.title}</dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="quote-cta">
                <ButtonLink
                  href={quote.cta.href}
                  label={quote.cta.label}
                  variant="primary"
                  ariaLabel={quote.cta.ariaLabel}
                />
              </div>
            </div>
            <div className="quote-delivery">
              <h3 className="label quote-label">{quote.deliveryLabel}</h3>
              <div className="quote-scope quiet">
                <p>{quote.formats}</p>
                <p>{quote.scope}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
