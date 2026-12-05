import { SHOW_LEGAL_DRAFT } from '../launch'
import { LegalShell, Placeholder } from './LegalPage'

export function PrivacyPage() {
  return (
    <LegalShell title="Privacy statement" showDraft={SHOW_LEGAL_DRAFT}>
      <p>
        <strong>DRAFT – not legal advice – requires owner/legal review</strong>
      </p>
      <p>
        <em>
          Last updated: <Placeholder>[DATE – TO BE CONFIRMED BY OWNER]</Placeholder>
        </em>
      </p>

      <h2>Who we are and how to contact us</h2>
      <p>
        The controller for the personal data described here is Blackwell Studio,{' '}
        <Placeholder>[legal name of the owner / trade name – TO BE CONFIRMED BY OWNER]</Placeholder>, a sole
        proprietorship (eenmanszaak) based in the Netherlands.
      </p>
      <ul>
        <li>
          Chamber of Commerce (KvK) number:{' '}
          <Placeholder>[KvK number – TO BE CONFIRMED BY OWNER — not yet registered]</Placeholder>
        </li>
        <li>
          VAT identification number (btw-id):{' '}
          <Placeholder>[btw-id – TO BE CONFIRMED BY OWNER — not yet issued]</Placeholder>
        </li>
        <li>
          Address: <Placeholder>[geographic / postal address – TO BE CONFIRMED BY OWNER — no public address has been approved]</Placeholder>
        </li>
      </ul>
      <p>
        For any privacy question or request, email <strong>info@blackwellstudio.nl</strong>. We do not publish a
        telephone number.
      </p>

      <h2>What personal data we process</h2>
      <p>
        We process only the limited data that arises from running the website and from email correspondence with
        business contacts:
      </p>
      <ul>
        <li>
          <strong>GitHub Pages hosting logs.</strong> The website is hosted on GitHub Pages. When you visit it, GitHub
          may automatically log technical data such as your IP address, the date and time of the request, the page
          requested, and your browser or device information. We do not operate our own analytics and we do not keep a
          separate copy of these logs.
        </li>
        <li>
          <strong>Emails you send us (Zoho Mail).</strong> The site has no contact forms. If you email us at
          info@blackwellstudio.nl or sales@blackwellstudio.nl, we receive your email address, your name and job title
          (if you include them), your organisation's name, the content of your message and any attachments, plus
          normal email metadata. These emails are processed in Zoho Mail.
        </li>
      </ul>
      <p>We do not ask for special categories of personal data. Please do not send them to us.</p>

      <h2>Why we use it and our legal basis (GDPR)</h2>
      <ul>
        <li>
          <strong>Hosting the website, keeping it secure and stopping abuse.</strong> Data: GitHub Pages hosting logs.
          Legal basis: legitimate interest (art. 6(1)(f) GDPR) in running a secure and working website.
        </li>
        <li>
          <strong>Answering questions and preparing quotes for business clients.</strong> Data: emails and their
          content, processed in Zoho Mail. Legal basis: steps taken at the request of the data subject prior to
          entering into a contract, or performing a contract (art. 6(1)(b) GDPR). Where that does not apply, for
          example a general question from someone at a company: legitimate interest (art. 6(1)(f) GDPR) in replying to
          business enquiries.
        </li>
        <li>
          <strong>Keeping business records.</strong> Data: emails and records relating to quotes and orders. Legal
          basis: legal obligation (art. 6(1)(c) GDPR), where retention is required by law{' '}
          <Placeholder>[retention period – TO BE CONFIRMED BY OWNER]</Placeholder>.
        </li>
      </ul>

      <h2>Who receives your data</h2>
      <ul>
        <li>
          <strong>Zoho</strong> (email provider). Emails to info@ and sales@ are processed in Zoho Mail. Zoho acts as
          our processor.{' '}
          <Placeholder>[Contracting Zoho entity and data-centre region – TO BE CONFIRMED BY OWNER]</Placeholder>
        </li>
        <li>
          <strong>GitHub</strong> (website host, GitHub Pages). GitHub processes hosting logs when you visit the site.{' '}
          <Placeholder>[Whether GitHub acts as our processor or as an independent controller for these logs – TO BE CONFIRMED BY OWNER]</Placeholder>
        </li>
      </ul>
      <p>We do not sell your data. We only share it with others where the law requires us to.</p>

      <h2>Transfers outside the EU</h2>
      <p>
        GitHub, and possibly Zoho, may process data outside the European Economic Area, including in the United
        States. In those cases the transfer relies on an appropriate safeguard, for example the EU-US Data Privacy
        Framework and/or Standard Contractual Clauses – <Placeholder>[TO BE CONFIRMED BY OWNER]</Placeholder>. To ask
        about these safeguards, contact info@blackwellstudio.nl.
      </p>

      <h2>How long we keep your data</h2>
      <ul>
        <li>
          <strong>Emails:</strong> we keep them for <Placeholder>[retention period – TO BE CONFIRMED BY OWNER]</Placeholder>{' '}
          after our last contact. Emails that form part of our business or tax records are kept for as long as the law
          requires.
        </li>
        <li>
          <strong>Hosting logs:</strong> GitHub keeps these under its own retention policy. We do not keep separate
          copies.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You have the right to access your data and to have it rectified, erased or restricted. You can also object to
        processing that is based on legitimate interest and ask for data portability. Email info@blackwellstudio.nl to
        use any of these rights. We may ask you to confirm your identity. We will reply within one month, which can be
        extended where the GDPR allows it.
      </p>

      <h2>Complaints</h2>
      <p>
        You have the right to complain to the Dutch Data Protection Authority, the Autoriteit Persoonsgegevens (
        <a href="https://autoriteitpersoonsgegevens.nl">autoriteitpersoonsgegevens.nl</a>
        ), or to the supervisory authority in your own EU country. We would appreciate the chance to resolve your
        concern first.
      </p>

      <h2>No cookies, no tracking, no analytics</h2>
      <p>
        This website does not use cookies, analytics, tracking pixels or advertising trackers, and it does not profile
        visitors. No cookie banner is used, because the site does not use technologies that require consent.
      </p>

      <h2>Changes to this statement</h2>
      <p>
        We may update this statement. The latest version is always on this page, and the date at the top shows when it
        was last changed.
      </p>
    </LegalShell>
  )
}
