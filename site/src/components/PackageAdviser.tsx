import { useState, type FormEvent } from 'react'
import { salesEmail } from '../content/site'

const questions = [
  { title: 'What is your primary objective?', options: ['Test a new creative direction', 'Expand our advertising creatives', 'Develop a larger campaign'] },
  { title: 'How many original creative directions do you need?', options: ['One', 'Two or three', 'Four or more'] },
  { title: 'Which production formats do you need?', options: ['Standard social video and static ads', 'Custom production requirements'] },
  { title: 'Do you need specialist licensing, localisation or volume?', options: ['No', 'Yes'] },
] as const

const packages = [
  { name: 'Essential', summary: 'A focused creative direction.', items: ['2 videos: 1 original concept + 1 variation', '2 static ads', 'Advertising copy', '1 revision round', '100% upfront'] },
  { name: 'Signature', summary: 'More room to create.', items: ['5 videos: 3 original concepts + 2 variations', '5 static ads', 'Advertising copy', '2 revision rounds', '50% upfront, 50% before final delivery'] },
] as const

type Recommendation = 'Essential' | 'Signature' | 'Bespoke'
export function recommendPackage(answers: readonly number[]): Recommendation {
  if (answers[0] === 2 || answers[1] === 2 || answers[2] === 1 || answers[3] === 1) return 'Bespoke'
  return answers[0] === 1 || answers[1] === 1 ? 'Signature' : 'Essential'
}

function configuredPrice(value: unknown): number | null {
  if (typeof value !== 'string' || !value.trim()) return null
  const amount = Number(value)
  return Number.isFinite(amount) && amount > 0 ? amount : null
}
const euro = (value: number) => new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 2 }).format(value)

export function PackageAdviser() {
  const [answers, setAnswers] = useState<number[]>([-1, -1, -1, -1])
  const [submitted, setSubmitted] = useState(false)
  const complete = questions.every((question, i) => answers[i] >= 0 && answers[i] < question.options.length)
  const recommendation = submitted && complete ? recommendPackage(answers) : null
  const standardPrice = recommendation === 'Essential'
    ? configuredPrice(import.meta.env.VITE_ESSENTIAL_PRICE)
    : recommendation === 'Signature' ? configuredPrice(import.meta.env.VITE_SIGNATURE_PRICE) : null
  const foundingPrice = recommendation === 'Signature' && import.meta.env.VITE_FOUNDING_OFFER === 'true'
    ? configuredPrice(import.meta.env.VITE_FOUNDING_PRICE) : null
  const offer = foundingPrice !== null && standardPrice !== null && foundingPrice < standardPrice ? foundingPrice : null
  const summary = recommendation ? [
    'Hello Blackwell Studio,',
    '',
    'I would like to discuss the recommended package: ' + recommendation,
    ...questions.map((question, i) => question.title + ' ' + question.options[answers[i]]),
    'Please confirm scope, availability and a quotation.',
  ].join('\n') : ''

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (complete) setSubmitted(true)
  }

  return (
    <section className="section on-dark package-scene" id="adviser" aria-labelledby="adviser-title" tabIndex={-1}>
      <div className="shell">
        <p className="section-kicker">Creative packages</p>
        <h2 className="h2" id="adviser-title">Find your creative direction.</h2>
        <div className="package-grid">
          {packages.map((item) => (
            <article key={item.name} className="package-card">
              <h3>{item.name}</h3>
              <p>{item.summary}</p>
              <ul>{item.items.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="quiet package-note">One-time B2B packages. Scope, usage rights and timelines are confirmed in a written quotation.</p>
        <form className="package-form" onSubmit={submit}>
          <p>Four questions. One tailored recommendation.</p>
          {questions.map((question, i) => (
            <fieldset key={question.title}>
              <legend>{question.title}</legend>
              {question.options.map((option, j) => (
                <label key={option}>
                  <input type="radio" name={'package-question-' + i} required checked={answers[i] === j}
                    onChange={() => { setAnswers(previous => previous.map((answer, k) => k === i ? j : answer)); setSubmitted(false) }} />
                  <span>{option}</span>
                </label>
              ))}
            </fieldset>
          ))}
          <div className="enquiry-actions">
            <button type="submit" className="btn btn-primary">Reveal recommendation <span aria-hidden="true">→</span></button>
            <button type="button" className="copy-brief" onClick={() => { setAnswers([-1, -1, -1, -1]); setSubmitted(false) }}>Reset</button>
          </div>
        </form>
        <div className="package-result" aria-live="polite">
          {recommendation && <>
            <p className="section-kicker">Your recommended package</p>
            <h3>{recommendation}</h3>
            {standardPrice !== null && <p className="package-price">{euro(standardPrice)} <small>excl. VAT · one-time</small></p>}
            {offer !== null && <p>Founding client offer: {euro(offer)} excl. VAT, subject to availability among the first three Signature clients.</p>}
            {standardPrice === null && <p>Request a tailored quotation.</p>}
            <p>{recommendation === 'Bespoke' ? 'A tailored scope for your campaign requirements.' : 'Final scope, availability and delivery are confirmed in your quotation.'}</p>
            <a className="btn btn-primary" href={'mailto:' + salesEmail + '?subject=' + encodeURIComponent(recommendation + ' package enquiry') + '&body=' + encodeURIComponent(summary)}>Request a quotation <span aria-hidden="true">→</span></a>
          </>}
        </div>
        <noscript><p>Contact <a href={'mailto:' + salesEmail}>{salesEmail}</a> for a package recommendation.</p></noscript>
      </div>
    </section>
  )
}
