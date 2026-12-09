# Blackwell Studio project context

Blackwell Studio is an independent B2B advertising studio. The site introduces video and static advertising, creative direction, design and copy. Essential and Signature are one-time packages. The adviser recommends Bespoke when the brief needs a custom scope. A written quotation controls scope, final price, usage rights and timelines.

The repository contains a React 19 and TypeScript application in `site`. Vite produces client and server bundles and a Node script prerenders the homepage, privacy statement, terms and 404. The site has no submission server, database, payment checkout or analytics. The adviser computes a recommendation in the browser. The enquiry and adviser prepare email drafts, and the enquiry can also copy a brief. Visitors decide whether to send those drafts.

The approved Black Bordeaux baseline is `feature/mobile-editorial-v3` at `1c47c4b`. It includes twelve speculative advertisements, the particle B, the responsive typography refinement, and the final pre-launch audit fixes. `feature/commercial-integration` at `34892c5` adds the adviser, commercial messaging and draft legal changes on top of that baseline. `feature/codex-cloud-migration` carries both histories and the reproducible development setup.

The asset pipeline serves versioned images, fonts and brand art from the repository. Normal development uses the committed optimized images. The legacy asset regeneration script still references original handoff files and is outside the build and test workflow. Check which source files are available before running it.

The launch remains on hold pending legal and business setup and mail/DNS handoff. Cloudflare Pages is only the proposed site host. Codex Cloud is a development environment. The full operational checklist is in [docs/LAUNCH.md](docs/LAUNCH.md).
