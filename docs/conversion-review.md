# Blackwell Studio conversion review

## Black Bordeaux direction

The previous homepage already had a clear B2B offer, a portfolio ahead of the services, and a tested email-draft workflow. The small three-across work row and repeated split headings made the page read like an index. The redesign gives the bakehouse campaign its own landscape spread, the other concepts their original portrait and square shapes, and the service package a large editorial list. Obsidian frames the artwork, Bordeaux carries the hero and service offer, ivory gives the studio statement a pause, and Deep Wine highlights the enquiry. Rose Gold marks type, rules and focus states.

The references informed different decisions. [Further](https://www.further.group/) and [Pentagram](https://www.pentagram.com/) informed the scale and the work-first sequence. [Superside](https://www.superside.com/), [StudioNow](https://studionow.com/) and [100 Pound Social](https://100poundsocial.com/about/) informed the clear package and process. The 100 Pound Social homepage was unavailable directly, so its indexed pages and About page were used. [Influence Hunter](https://influencehunter.com/), [ThrillX’s case study](https://thrillxdesign.com/influence-hunter-case-study/), [Sprava](https://spravadigital.com/cases/agency-website-redesign-with-conversion-growth) and [First Digital Media](https://firstdigitalmedia.co.uk/) informed the short enquiry route and the problem-to-response case notes.

After launch approval, test whether the large opening campaign encourages more visitors to open concept notes and proceed to a proposal. Compare “Discuss your project” with “Request a creative proposal” using enquiry initiation and qualified leads as separate measures. The hero action is visible on the tested phone sizes, so the mobile design uses in-flow actions to keep the portfolio and enquiry unobstructed.

## Portfolio coverage

Ottervale already represents premium homeware and e-commerce. Marlow & Pitch demonstrates appointment-led advertising for a specialist service, and Halvard Bakehouse shows a local retail visit as the desired action. All three are speculative, with no client or performance claims. The current collection gives prospects creative range. Higher-consideration enquiries for interiors and automotive are the clearest gaps.

### Optional concept briefs

Use fictional names and original artwork. Keep generated images free of lettering, logos, badges and identifiable third-party products. Add the advertising copy as selectable text during layout. Label each project as speculative on the portfolio page.

**Bespoke kitchen consultations**

- Audience and goal. Homeowners planning a premium renovation who want to book a design consultation before choosing a supplier.
- Artwork. A photoreal editorial interior with dark-stained oak joinery, a honed limestone island, a softly lit window and one restrained domestic detail. Side lighting should reveal the joinery and stone texture. Keep the left third visually quiet and keep core joinery and worktop details within the center 60% of the frame. Produce a landscape 3:2 master plus a portrait 4:5 crop.
- Composition. A horizontal interior spread. Keep the text left aligned over the quiet part of the room and let the island lead into the image. Headline “Start with how you live.” Supporting copy “Bespoke kitchens designed around your routine.” Action “Book a design consultation.”

**Independent dealership test drives**

- Audience and goal. Buyers comparing premium used cars who want to reserve a test drive.
- Artwork. An unbadged, fictional estate car seen in a rear three-quarter view on a wet dealership forecourt at blue hour. Use restrained reflections, a credible vehicle shape and clear separation between bodywork and the background. Keep the top quarter dark and open and put the car through the middle of the frame. Produce a vertical 4:5 master and a square crop.
- Composition. A photography-led poster with a short line across the sky and a compact action near the lower edge. Headline “Take the long way.” Supporting copy “Meet your next car on the road.” Action “Reserve a test drive.”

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
