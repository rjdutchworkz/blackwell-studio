import { faq } from '../content/site'

export function Faq() {
  return (
    <section className="section on-ivory" id="faq" aria-labelledby="faq-title" tabIndex={-1}>
      <div className="shell faq-layout">
        <h2 id="faq-title" className="h2">Frequently asked questions</h2>
        <div className="faq-list">
          {faq.map(({ question, answer }) => (
            <details className="editorial-details" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
