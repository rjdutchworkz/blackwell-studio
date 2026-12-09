# Blackwell Studio launch runbook

Status is **NO-GO for public release** while the legal copy and mail migration checks below are open. Cloudflare Pages is the proposed host for `blackwellstudio.nl`. This runbook is for a future, explicitly approved release.

## Cloudflare Pages build

| Setting | Value |
|---|---|
| Framework preset | React (Vite) |
| Root directory | `site` |
| Build image | v3. Node is pinned in `site/.node-version`. |
| Build command | `npm ci && npm run build` |
| Build output | `dist` relative to `site` |
| Build variable | `SKIP_DEPENDENCY_INSTALL=1` |
| Application base | `/`. Leave `VITE_BASE` unset. |
| Preview environment | Leave release variables unset. Keep automatic preview deployments disabled. |
| Production environment | Only after editorial and legal sign-off, set `VITE_PUBLIC_LAUNCH=true`, `VITE_SITE_URL=https://blackwellstudio.nl` and `VITE_LEGAL_DRAFT=false`. |

Use the reviewed release commit and the production branch the owner selects. Disable automatic production builds until the owner approves release. If a hosted preview is separately approved, restrict access before publishing it. The default `pages.dev` production hostname and custom domains require their own protection or redirect rules. [Build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Build image](https://developers.cloudflare.com/pages/configuration/build-image/) · [Branch controls](https://developers.cloudflare.com/pages/configuration/branch-build-controls/) · [Preview access](https://developers.cloudflare.com/pages/configuration/preview-deployments/)

Only `site/dist` is the publishable output. It includes a Pages `_headers` file, prerendered `index.html`, `privacy.html`, `terms.html` and `404.html`. Pages serves the legal files at the extensionless paths `/privacy` and `/terms`. The top-level `404.html` makes unmatched pages and assets return a 404 response instead of a homepage fallback. The build reuses the site's content security policy in the HTML. [Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [Static headers](https://developers.cloudflare.com/pages/configuration/headers/)

The local preview keeps its banner, legal draft notices, HTML and HTTP `noindex, nofollow`, `robots.txt` with `Disallow: /` and no sitemap. The production switch fails while the legal draft flag, placeholders, draft notices or draft legal descriptions remain. After approval, verify that the release artifact uses absolute canonical and social URLs, lists `/`, `/privacy` and `/terms` in the sitemap, and keeps the 404 page non-indexable.

## Domain migration and Zoho mail

The 8 December 2026 public DNS check found Namecheap BasicDNS, Zoho EU MX at priorities 10, 20 and 50, and one apex SPF policy, `v=spf1 include:zohomail.eu ~all`. There was no public `_dmarc.blackwellstudio.nl` TXT response from either authoritative nameserver or the independent resolver. Verify that result in the current zone, confirm the intended policy with the owner, and use the exact configured DKIM selectors from Zoho when validating the migration.

1. Export the entire current authoritative zone and save the active nameservers, TTLs and DNSSEC/DS settings privately. A live lookup can verify known names. Use the existing zone and Zoho Mail Admin Console to inventory all names, including DKIM selectors that cannot be discovered by a generic public lookup.
2. Before replacing nameservers, import the zone into Cloudflare and compare the old and new records by owner name, type, value and priority. Copy all active Zoho MX records, the single SPF policy at the correct name, every DKIM selector and TXT or CNAME target, the DMARC TXT policy, and any Zoho verification records or mail-related CNAMEs. Keep mail-related CNAMEs DNS-only. Keep existing mail policy values and priorities. Resolve any missing or conflicting records with the owner before cutover.
3. Check DNSSEC status at the registrar and in the current zone. If the current zone is signed, plan the DS transition before swapping nameservers. Cloudflare documents removing the old DS and waiting for expiry when migrating without a coordinated multi-signer setup. After the new zone is stable, enable DNSSEC and publish its DS record if approved.
4. Once authorized, delegate the domain to the Cloudflare-assigned nameservers and compare the active zone with the saved zone again. Apex hosting on Pages requires Cloudflare nameservers. Add the apex to the Pages project through Custom domains. Add or route `www` to the canonical apex while preserving paths and query strings. Confirm TLS issuance and check any CAA records before launch. Apply only the website routing changes and keep mail records as verified in step 2.
5. After propagation, compare MX, SPF, all known DKIM selectors and DMARC against the baseline. Verify the domains in Zoho, then use an owner-approved internal test mailbox for inbound and outbound checks. Inspect the received authentication headers. Verify HTTPS, site routes, the 404 status, the apex redirect, metadata and `robots.txt` directly on the approved domain.
6. Keep the provider's original zone active during the migration. If mail or web routing fails, restore the previous delegation or web routing as appropriate. Restore compatible DNSSEC settings with the rollback and verify resolution and mail again.

[Cloudflare custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) · [Zone import and export](https://developers.cloudflare.com/dns/manage-dns-records/how-to/import-and-export/) · [DNS migration preparation](https://developers.cloudflare.com/learning-paths/dns-best-practices/concepts/phase-2/) · [Zoho MX settings](https://www.zoho.com/mail/help/adminconsole/configure-email-delivery.html)

## Legal and owner sign-off

Confirm these items against the actual business setup and vendor accounts. Retain the draft notices until the final text is approved.

| Document | Open items |
|---|---|
| Privacy and terms | Effective or updated date on each page, actual legal owner and trade name, legal form, KvK registration, VAT ID where applicable, and approved address for publication. Review each document with the owner and legal adviser. |
| Privacy | Retention period for business and tax records, and a separate period for ordinary enquiries. Confirm the Zoho contracting entity, role and region. Confirm the Cloudflare contracting entity, role, applicable data-processing terms and enabled services. Verify actual request data, logging settings, log retention and any separately retained copies. Confirm each provider's processing locations, any transfers outside the EEA and the safeguards actually used. Confirm the stated lawful bases, data sharing, rights workflow and the cookies/analytics statement against production settings. |
| Terms | Quote validity, VAT rate or KOR and reverse-charge treatment, whether to use the proposed 50/50 deposit and payment schedule, invoice payment deadline, and the business payment account before taking deposits. Confirm copyright transfer or licence and its media, territory and duration. Confirm liability cap, claim notification period, force-majeure termination threshold and competent court/district. Decide any pre-start cancellation fee, how work in progress is valued, and the refund deadline and method. Confirm the commercial terms and B2B-only acceptance process before use. |
| Operations | Approve the Pages project and release commit, verify the current Zoho DKIM selectors from the zone and account, and resolve or confirm the DMARC policy before migration. Confirm the ownership and operation of both business inboxes. |

Update the legal page descriptions in `site/src/content/pages.ts` with the approved content. Keep a dated record of the sign-off and approved release commit.


## Commercial integration review (private local preview)

The approved commercial model is one-time B2B Essential and Signature packages with Bespoke recommended only when the adviser identifies custom requirements. Package pricing is not displayed until all four questions are answered and submitted. The public source repository must not contain actual package price values; configure approved prices in ignored `site/.env.local` for local preview and in the approved deployment environment only after explicit release approval. Vite client variables are included in browser bundles: this is presentation gating, not confidential price protection. A genuinely confidential price requires a server-side mechanism. Do not enable the founding offer unless an eligible slot among the first three Signature customers remains.

Existing fictional artwork is retained as an internal design reference. The commercial default hides it. Set `VITE_PRIVATE_SPEC_PORTFOLIO=true` only on localhost or an authenticated internal preview to review the approved gallery. A release build ignores the flag. Obtain written permission before adding real-brand work to the commercial portfolio. The repository and integrated branch are publicly readable, including the artwork already in Git history.

Do not deploy or merge into the production branch without owner approval. Noindex is not access control; any separately approved hosted preview must have access restrictions. Verify mobile layout, accessibility, all 36 adviser combinations, email draft, configured and missing-price states, reset, and the complete production build before merging. Validate deliverables against production testing. Legal drafts and all original release blockers remain open.
