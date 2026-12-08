import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact, salesEmail } from '../content/site'

const emailLink = `mailto:${salesEmail}?subject=Creative%20proposal%20enquiry`

function buildBrief(form: HTMLFormElement) {
  const values = new FormData(form)
  const company = String(values.get('company')).trim()
  const email = String(values.get('email')).trim()
  const website = String(values.get('website')).trim()
  const objective = String(values.get('objective')).trim()
  return [
    'Hello Blackwell Studio,',
    '',
    'I’d like to request a creative proposal.',
    '',
    `Company: ${company}`,
    `Business email: ${email}`,
    ...(website ? [`Website: ${website}`] : []),
    '',
    'Project brief',
    objective,
  ].join('\n')
}

export function Contact() {
  const [backup, setBackup] = useState('')
  const [status, setStatus] = useState('')
  const backupRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!backup) return
    backupRef.current?.focus()
    backupRef.current?.select()
  }, [backup])

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const brief = buildBrief(event.currentTarget)
    const href = `${emailLink}&body=${encodeURIComponent(brief.replace(/\r?\n/g, '\r\n'))}`
    if (href.length > 2000) {
      setBackup(brief)
      setStatus('This brief is long for an email link. Copy it into a new email.')
      return
    }
    setBackup('')
    setStatus('Continue in your email app. If it doesn’t open, copy the brief and email us directly.')
    const link = document.createElement('a')
    link.href = href
    link.click()
  }

  async function copyDraft(form: HTMLFormElement | null) {
    if (!form?.reportValidity()) return
    const brief = buildBrief(form)
    try {
      await navigator.clipboard.writeText(brief)
      setBackup('')
      setStatus('Brief copied. Paste it into an email to ' + salesEmail + '.')
    } catch {
      setBackup(brief)
      setStatus('Select and copy the brief below.')
    }
  }

  return (
    <section className="contact on-dark" id="quote" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="shell enquiry-layout" id="contact">
        <div className="enquiry-intro">
          <p className="section-kicker">{contact.label}</p>
          <h2 id="contact-title" className="h2">
            {contact.titleBefore}{' '}<br /><em className="accent">{contact.titleAccent}</em>
          </h2>
          <p className="quiet">{contact.intro}</p>
          <p className="enquiry-reassurance">{contact.reassurance}</p>
          <a className="direct-email" href={emailLink}>{salesEmail}</a>
        </div>
        <form className="enquiry-form" onSubmit={openDraft} action={emailLink} method="post" encType="text/plain">
          <div className="enquiry-fields">
            <label>
              Company name
              <input name="company" autoComplete="organization" required pattern=".*\S.*" maxLength={100} />
            </label>
            <label>
              Business email
              <input type="email" name="email" autoComplete="email" required maxLength={160} />
            </label>
            <label>
              Website <span className="field-note">(optional)</span>
              <input name="website" inputMode="url" autoComplete="url" placeholder="example.com" maxLength={160} />
            </label>
            <label>
              Project brief
              <textarea
                name="objective"
                rows={4}
                required
                maxLength={600}
                aria-describedby="brief-hint"
                onChange={({ currentTarget }) => currentTarget.setCustomValidity(
                  currentTarget.value && !currentTarget.value.trim() ? 'Enter a short project brief.' : '',
                )}
              />
              <span className="field-note" id="brief-hint">What are you promoting, who should it reach and when do you need it?</span>
            </label>
          </div>
          <p className="field-note" id="draft-note">Review and send the draft from your email app, or copy the brief to send it yourself.</p>
          <div className="enquiry-actions">
            <button type="submit" className="btn btn-primary" aria-describedby="draft-note">
              Continue to email <span aria-hidden="true">→</span>
            </button>
            <button type="button" className="copy-brief" onClick={(event) => void copyDraft(event.currentTarget.form)}>
              Copy brief
            </button>
          </div>
          <p className="enquiry-status field-note" role="status">{status}</p>
          {backup && (
            <label className="enquiry-backup">
              Your brief
              <textarea ref={backupRef} value={backup} rows={7} readOnly />
            </label>
          )}
        </form>
      </div>
    </section>
  )
}
