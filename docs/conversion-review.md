# Blackwell Studio conversion review

## Black Bordeaux direction

The previous homepage already had a clear B2B offer, a portfolio ahead of the services, and a tested email-draft workflow. The small three-across work row and repeated split headings made the page read like an index. The redesign gives the bakehouse campaign its own landscape spread, the other concepts their original portrait and square shapes, and the service package a large editorial list. Obsidian frames the artwork, Bordeaux carries the hero and service offer, ivory gives the studio statement a pause, and Deep Wine highlights the enquiry. Rose Gold marks type, rules and focus states.

The references informed different decisions. [Further](https://www.further.group/) and [Pentagram](https://www.pentagram.com/) informed the scale and the work-first sequence. [Superside](https://www.superside.com/), [StudioNow](https://studionow.com/) and [100 Pound Social](https://100poundsocial.com/about/) informed the clear package and process. The 100 Pound Social homepage was unavailable directly, so its indexed pages and About page were used. [Influence Hunter](https://influencehunter.com/), [ThrillX’s case study](https://thrillxdesign.com/influence-hunter-case-study/), [Sprava](https://spravadigital.com/cases/agency-website-redesign-with-conversion-growth) and [First Digital Media](https://firstdigitalmedia.co.uk/) informed the short enquiry route and the problem-to-response case notes.

After launch approval, test whether the large opening campaign encourages more visitors to open concept notes and proceed to a proposal. Compare “Discuss your project” with “Request a creative proposal” using enquiry initiation and qualified leads as separate measures. The hero action is visible on the tested phone sizes, so the mobile design uses in-flow actions to keep the portfolio and enquiry unobstructed.

## Portfolio coverage

Ottervale already represents premium homeware and e-commerce. Marlow & Pitch demonstrates appointment-led advertising for a specialist service, and Halvard Bakehouse shows a local retail visit as the desired action. All three are speculative, with no client or performance claims. The current collection gives prospects creative range. Higher-consideration enquiries for interiors and automotive are the clearest gaps.

### Production briefs

See [Portfolio production briefs](portfolio-production-briefs.md) for the three proposed campaigns and the single-brief comparison. Keep the approved work in place until the new artwork is approved.

## Measurement after launch approval

Define and approve the collection method before enabling any instrumentation. Start with aggregate counts by date and website surface. Keep project details and email addresses out of event payloads. Treat clicks as signs of intent and count received enquiries from the mailbox or an approved submission system.

| Event | When to record it | Interpretation |
| --- | --- | --- |
| `proposal_cta_click` | Someone activates a proposal link in the hero, navigation or portfolio. Record the surface. | Website interaction |
| `portfolio_engaged` | Someone opens the notes for a concept. Record the concept ID. | Website interaction |
| `enquiry_initiated` | The site requests that the mail app open a valid draft, or copying the brief succeeds. Record the method and count one initiation per enquiry journey if both are used. | Enquiry intent |
| `enquiry_submitted` | A future approved submission service confirms a successful submission. Leave this event disabled for the email-draft workflow. | Confirmed submission |
| Qualified enquiry | An actual business enquiry is received with an offering and objective that fit the studio’s scope. Record once per project. | Commercial lead |
| Quotation issued | A formal quote is issued for the lead. | Commercial milestone |
| Quotation accepted | The business accepts the quote. | Commercial conversion |

Review the counts across the funnel and calculate qualification and acceptance rates from the commercial records. A mail client opening does not establish that an enquiry was sent or received.

## Decisions for the owner

- Confirm the legal entity and registration details, payment terms, and usage-rights language in the draft terms and privacy pages before publication.
- Decide whether the email workflow is sufficient after testing in the desktop and mobile mail clients clients actually use. A hosted submission backend requires a decision on delivery, spam protection and privacy before implementation.
- Decide whether to commission the optional concepts based on the industries the studio intends to pursue first.
