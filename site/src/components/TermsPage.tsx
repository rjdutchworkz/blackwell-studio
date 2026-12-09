import { SHOW_LEGAL_DRAFT } from '../launch'
import { LegalShell, Placeholder } from './LegalPage'

export function TermsPage() {
  return (
    <LegalShell title="Creative services terms (B2B)" showDraft={SHOW_LEGAL_DRAFT}>
      <p>
        <strong>DRAFT – not legal advice – requires owner/legal review</strong>
      </p>
      <p>
        <em>
          Version: <Placeholder>[DATE – TO BE CONFIRMED BY OWNER]</Placeholder>
        </em>
      </p>
      <p>
        These terms apply to all quotes and orders for creative services from Blackwell Studio,{' '}
        <Placeholder>[legal name of the owner – TO BE CONFIRMED BY OWNER]</Placeholder>, a Dutch sole proprietorship
        (eenmanszaak).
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
        <li>Email for quotes and orders: sales@blackwellstudio.nl</li>
        <li>Email for general questions: info@blackwellstudio.nl</li>
      </ul>
      <p>
        <strong>These terms are for business clients only (B2B).</strong> Blackwell Studio does not accept contracts
        with consumers (particulieren). By requesting a quote or accepting an Order, the Client confirms that it is
        acting in the course of its trade, business or profession and not as a consumer. Consumer withdrawal rights
        and other consumer-protection rules for distance contracts do not apply.
      </p>

      <h2>Definitions</h2>
      <ul>
        <li>
          <strong>We / Blackwell Studio:</strong> the service provider named above.
        </li>
        <li>
          <strong>Client:</strong> the business (legal entity or sole proprietor acting in the course of its business)
          that requests a quote or places an order.
        </li>
        <li>
          <strong>Quote:</strong> our written offer, sent by email, describing the scope, formats, target timeline and
          fees, and referring to these terms.
        </li>
        <li>
          <strong>Order:</strong> a Quote that the Client has accepted in writing.
        </li>
        <li>
          <strong>Package:</strong> the standard service described under Scope and deliverables, unless the Quote
          states a different scope.
        </li>
        <li>
          <strong>Deliverables:</strong> the final ad concepts, copy and files we deliver under an Order.
        </li>
        <li>
          <strong>Client Materials:</strong> logos, images, text, brand guidelines, product information and other
          inputs the Client provides.
        </li>
      </ul>

      <h2>Quotes and acceptance</h2>
      <ul>
        <li>
          Every engagement starts with a Quote. Indicative package prices may be shown after completing the package adviser; the written Quote controls the final scope and price. Enquiries are made by
          email; we do not offer consumer checkout.
        </li>
        <li>
          A Quote is valid for <Placeholder>[validity period – TO BE CONFIRMED BY OWNER]</Placeholder> unless it says
          otherwise.
        </li>
        <li>
          An Order exists only once the Client has accepted the Quote <strong>and these terms in writing by email</strong>{' '}
          (or another durable written form we agree). These terms form part of every Quote. We will keep a record of
          each acceptance.
        </li>
        <li>Any general terms of the Client do not apply unless we agree to them in writing.</li>
      </ul>

      <h2>Scope and deliverables</h2>
      <ul>
        <li>
          Essential provisionally includes two videos (one original concept and one variation), two static ads, advertising copy and one consolidated revision round. Signature provisionally includes five videos (three original concepts and two variations), five static ads, advertising copy and two consolidated revision rounds. Bespoke scope is agreed in the Quote. Final deliverables are confirmed in the Quote.
        </li>
        <li>
          Formats, sizes and file types are <strong>as stated in the Quote</strong>.
        </li>
        <li>
          Unless the Quote says otherwise, the following are not included: media buying, advertising budget, campaign
          management, printing, and anything else not listed in the Quote. Extra work requires a
          new or updated Quote.
        </li>
      </ul>

      <h2>Revisions</h2>
      <ul>
        <li>
          Essential includes one consolidated revision round; Signature includes two. Bespoke revisions are specified in the Quote. The Client sends all feedback together in one email.
        </li>
        <li>Additional revision rounds within the agreed scope cost EUR 65 excluding VAT; new concepts or changes beyond the original brief require a separate Quote. Urgent delivery, if agreed and available, carries a 25% surcharge.</li>
      </ul>

      <h2>Timelines</h2>
      <ul>
        <li>
          The timeline starts once we have received <strong>complete Client Materials, the brief, written acceptance of the Quote and these terms, and any deposit stated in the Quote</strong>.
        </li>
        <li>
          The target delivery time is stated in the Quote. Timelines are targets, not fixed deadlines, unless the Quote
          expressly says otherwise. Late inputs or feedback from the Client move the timeline accordingly.
        </li>
      </ul>

      <h2>Client responsibilities</h2>
      <p>The Client:</p>
      <ul>
        <li>provides accurate, complete Client Materials on time;</li>
        <li>
          confirms that it is a business client and provides, on request, its business name, KvK or equivalent
          registration number, VAT identification number where applicable, and the name and role of the person
          authorised to accept the Quote;
        </li>
        <li>
          guarantees it holds all rights, licences and permissions needed for the Client Materials, and indemnifies us
          against third-party claims about them;
        </li>
        <li>
          is responsible for final approval of the Deliverables before use, including checking legal compliance,
          claims, trademarks and platform rules for its own products, sector and markets.
        </li>
      </ul>

      <h2>Payment, including deposit</h2>
      <ul>
        <li>
          Fees are as stated in the Quote and/or invoice, exclusive of VAT unless the Quote says otherwise.{' '}
          <Placeholder>
            [VAT treatment — TO BE CONFIRMED BY OWNER: standard VAT system selected; verify the applicable rate and reverse-charge or other cross-border treatment for each client.]
          </Placeholder>
        </li>
        <li>
          <strong>Payment schedule:</strong> unless the Quote states otherwise,{' '}
          <Placeholder>
            [APPROVED COMMERCIAL POLICY — LEGAL REVIEW REQUIRED: Essential is payable 100% upfront. Signature and the founding client offer require 50% upfront and 50% before final delivery. Bespoke milestones are agreed in the Quote. Production starts only after cleared upfront payment and receipt of required materials; final delivery requires full cleared payment.]
          </Placeholder>
          .
        </li>
        <li>
          Invoices are payable within <Placeholder>[payment term – TO BE CONFIRMED BY OWNER]</Placeholder> of the
          invoice date.
        </li>
        <li>
          If the Client pays late, we may charge statutory commercial interest and reasonable collection costs as
          provided by Dutch law for business-to-business transactions (art. 6:119a BW and art. 6:96 BW). We may also
          pause work until payment is received.
        </li>
        <li>
          Invoicing cannot begin until Blackwell Studio has completed the required business setup (including KvK
          registration, VAT identification number where applicable, and a payment account permitted for business use). Until then, no
          invoice will be issued and no deposit can be collected.
        </li>
      </ul>

      <h2>Intellectual property and usage licence</h2>
      <ul>
        <li>
          Ownership of, or a licence to, the final Deliverables passes to the Client{' '}
          <strong>only once the Order has been paid in full</strong>.{' '}
          <Placeholder>
            [Choose and confirm before publication: full transfer of copyright in the final Deliverables / exclusive
            licence; and the scope by media, territory and duration – TO BE CONFIRMED BY OWNER]
          </Placeholder>
        </li>
        <li>Until full payment, the Client may not use the Deliverables.</li>
        <li>Drafts, rejected concepts and working files remain ours unless the Quote says otherwise.</li>
        <li>We keep all rights to our pre-existing tools, templates, methods and know-how, and may keep using them.</li>
        <li>
          <strong>Portfolio use.</strong> We will only show the work in our portfolio, on our website or in our
          marketing <strong>with the Client's prior written consent</strong>.
        </li>
      </ul>

      <h2>AI-assisted production</h2>
      <p>Blackwell Studio may use AI-assisted tools in creative production. The Quote specifies applicable usage rights and third-party licence restrictions. We do not promise exclusive copyright in material that is not eligible for copyright protection. Both parties must cooperate on any legally required disclosures and the Client must approve factual product claims before publishing.</p>

      <h2>No performance guarantee</h2>
      <p>
        We create concepts with care, but we do <strong>not guarantee</strong> any advertising performance, results,
        sales or return on investment. We also do not guarantee that an advertising platform will approve the ads.
        Platform policies are outside our control.
      </p>

      <h2>Confidentiality</h2>
      <p>
        Both parties keep confidential any non-public information they receive from the other, and use it only to
        perform the Order. This does not apply to information that is public, that was already known, or that must be
        disclosed by law.
      </p>

      <h2>Liability</h2>
      <ul>
        <li>
          Our total liability per Order is limited to <strong>the fees paid for that Order</strong>{' '}
          <Placeholder>[liability cap – TO BE CONFIRMED BY OWNER]</Placeholder>. We are not liable for indirect or
          consequential loss, such as lost profit, lost revenue or lost data.
        </li>
        <li>
          These limits do not apply to damage caused by our intent or gross negligence (opzet of bewuste roekeloosheid),
          or to liability that cannot legally be limited.
        </li>
        <li>
          The Client must report any claim in writing within <Placeholder>[claim period – TO BE CONFIRMED BY OWNER]</Placeholder>{' '}
          after discovering it.
        </li>
      </ul>

      <h2>Force majeure</h2>
      <p>
        Neither party is liable for failing to perform because of circumstances beyond its reasonable control. Examples
        are illness of the sole proprietor, outages of hosting, email or software providers, and government measures.
        If force majeure lasts longer than <Placeholder>[period – TO BE CONFIRMED BY OWNER]</Placeholder>, either party
        may terminate the affected Order in writing. Work already performed is still paid for.
      </p>

      <h2>Termination and cancellation</h2>
      <ul>
        <li>
          Either party may terminate an Order in writing if the other party seriously breaches these terms and does not
          fix the breach within a reasonable period after written notice.
        </li>
        <li>Cancellation by the Client is covered in the cancellation and refund terms below.</li>
        <li>
          On termination, the Client pays for work performed up to that date. The intellectual-property rules then
          apply to anything that has been paid for.
        </li>
      </ul>

      <h2>Governing law and disputes</h2>
      <ul>
        <li>These terms and any Order are governed by the law of the Netherlands.</li>
        <li>
          Disputes will be submitted to the competent court of <Placeholder>[court / district – TO BE CONFIRMED BY OWNER]</Placeholder>,
          the Netherlands, unless mandatory law requires otherwise.
        </li>
      </ul>

      <h2 id="cancellation">Cancellation and refund (B2B)</h2>
      <p>These rules apply only to business clients. There is no consumer right of withdrawal.</p>
      <ul>
        <li>
          <strong>Cancellation before work starts.</strong> The Client may cancel an Order by email to
          sales@blackwellstudio.nl, before we have started work. Any amount already paid is refunded, minus{' '}
          <Placeholder>
            [no fee for work not performed; any actual preparatory work completed must be documented and accounted for – LEGAL REVIEW REQUIRED]
          </Placeholder>
          .
        </li>
        <li>
          <strong>Cancellation after work has started.</strong> The Client may cancel by email. The Client pays for
          work already performed up to the cancellation date{' '}
          <Placeholder>[actual work completed, documented using time and agreed scope or completed stages – method to be reviewed before publication]</Placeholder>. Any amount
          paid for <strong>work not yet performed</strong> is refunded.
        </li>
        <li>
          <strong>After delivery.</strong> Once the Deliverables have been delivered, no refund is given for the
          delivered work. This does not affect the Client's rights if the Deliverables do not match the agreed Order.
        </li>
        <li>
          Refunds are paid within <Placeholder>[refund period – TO BE CONFIRMED BY OWNER]</Placeholder> using the
          original payment method, where practical <Placeholder>[payment method – TO BE CONFIRMED BY OWNER]</Placeholder>.
        </li>
      </ul>
    </LegalShell>
  )
}
