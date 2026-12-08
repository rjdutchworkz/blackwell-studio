import { why } from '../content/site'
import { Reveal } from './Reveal'

export function Why() {
  return (
    <section className="section on-ivory studio-approach" id="why" aria-labelledby="why-title" tabIndex={-1}>
      <div className="shell" id="about">
        <Reveal>
          <div className="section-head">
            <p className="label">{why.label}</p>
            <h2 id="why-title" className="h2">
              {why.title}
            </h2>
            <p className="quiet">{why.line}</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
