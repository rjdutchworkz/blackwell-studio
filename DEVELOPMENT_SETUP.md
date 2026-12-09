# Development setup

## Runtime and commands

Use Node.js `22.23.4`, pinned in `site/.node-version`, and the repository lockfile. Start from the root of the selected repository checkout.

```sh
cd site
npm ci
npm run typecheck
npm run build
npm test
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open [the local preview](http://127.0.0.1:5173/). To run browser checks against production output, run `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort` in a separate terminal. Preview mode keeps the draft notices, noindex metadata and robots exclusion in place.

## Preview settings

| Variable | Development value |
|---|---|
| `VITE_PUBLIC_LAUNCH` | Unset or `false` |
| `VITE_LEGAL_DRAFT` | Unset or `true` |
| `VITE_SITE_URL`, `VITE_BASE` | Unset |
| `VITE_PRIVATE_SPEC_PORTFOLIO` | Unset or `false` for the commercial default. Use `true` only locally or behind authenticated preview access. |
| `VITE_ESSENTIAL_PRICE`, `VITE_SIGNATURE_PRICE`, `VITE_FOUNDING_PRICE` | Unset for shared testing. Use synthetic amounts for the price-display tests. |
| `VITE_FOUNDING_OFFER` | Unset or `false` for shared preview. |

Vite bakes `VITE_*` values into each build. Set matching preview flags when building and running the matching tests. Use an ignored `site/.env.local` for local settings and the environment settings for an authenticated cloud preview. Actual secrets belong in their approved vaults. No third-party keys, Windows credentials or customer data are required for development.

## Browser tests and comparison

Playwright is optional and can be installed outside the project. Set `BLACKWELL_PLAYWRIGHT` to the installed module directory. On Windows, the scripts use installed Edge by default. On Linux, install the Playwright Chromium binary and its supported system libraries during environment setup. Set `BLACKWELL_AXE` to an installed axe-core module directory to include automated accessibility checks.

```sh
# In the Cloud environment setup, using a writable cache outside the checkout
npm install --prefix "$HOME/.cache/blackwell-qa" --no-save playwright@1.65.2 axe-core@4.14.1
"$HOME/.cache/blackwell-qa/node_modules/.bin/playwright" install chromium
export BLACKWELL_PLAYWRIGHT="$HOME/.cache/blackwell-qa/node_modules/playwright"
export BLACKWELL_AXE="$HOME/.cache/blackwell-qa/node_modules/axe-core"

# With the built preview already serving on port 4173
npm run test:browser -- http://127.0.0.1:4173/
node scripts/capture-review.cjs /tmp/blackwell-review http://127.0.0.1:4173/
```

For price-display testing, use disposable synthetic prices, enable the founding switch for that run, and set `BLACKWELL_TEST_PRICING=true` when running the browser test. The synthetic founding price must be below the synthetic Signature price. Repeat once with all prices and the founding switch unset. Keep captured evidence outside Git.

## Codex Cloud settings

Use the GitHub connector for `rjdutchworkz/blackwell-studio`, ref `feature/codex-cloud-migration`, and repository mount `blackwell-studio`. In the environment editor, pin Node, set the install workflow to `cd site && npm ci`, and run the test commands above. Keep npm registry access available at install time. Playwright downloads also need its configured Chromium CDN if the browser is not already present. The site itself needs no internet access to render. Use GitHub connector access for repository updates.

For a Cloud preview, reuse the authenticated HTTP port 5173 when available and start Vite with `npm run dev -- --host 0.0.0.0 --port 5173 --strictPort`. Allow the exact trusted portal hostname if Vite rejects the host. Keep preview access authenticated. Save and republish the reusable environment configuration only after reviewing its repository ref, install script and Start skill. Publishing the environment configuration and deploying the website are separate operations. [Cloud environments guide](https://learn.chatgpt.com/docs/environments/cloud-environments)

Keep the existing Windows project on its original branch. Run the commercial branch in a separate checkout when both need to be open. Roll back by selecting the prior cloud configuration or starting from the previous verified Git ref. Use an ordinary revert commit for any later public-branch rollback.
