# Tool Factory

Free, mobile-first utility tools that run entirely in the browser. No signup. No uploads.

## Launch tools

| Tool | Path |
| --- | --- |
| Stock average calculator | `/finance/stock-average-calculator` |
| Paycheck calculator hourly | `/finance/paycheck-calculator-hourly` |
| Emergency fund calculator | `/finance/emergency-fund-calculator` |
| Net worth calculator | `/finance/net-worth-calculator` |
| Debt payoff calculator | `/finance/debt-payoff-calculator` |
| Present value calculator | `/finance/present-value-calculator` |
| Mortgage recast calculator (also recast mortgage calculator) | `/finance/mortgage-recast-calculator` |
| Real estate commission calculator | `/finance/real-estate-commission-calculator` |
| VAT number validator (also VAT number checker / EU VAT validator / VAT checker) | `/finance/vat-number-validator` |
| Break even sales calculator (also break even calculator / break-even point calculator) | `/finance/break-even-sales-calculator` |
| Student loan refinance calculator (also student loan refinancing calculator / refinance student loan calculator) | `/finance/student-loan-refinance-calculator` |
| UTM builder (also UTM generator / maker / link builder) | `/seo/utm-builder` |
| Robots.txt builder (also robot.txt generator) | `/seo/robots-txt-builder` |
| Schema markup validator (also schema checker) | `/seo/schema-markup-validator` |
| Domain age checker (also website age checker / WHOIS age checker) | `/seo/domain-age-checker` |
| UUID generator (also online GUID generator) | `/dev/uuid-generator` |
| JWT decoder (also JWT token decoder) | `/dev/jwt-decoder` |
| Cron expression generator (also cron maker) | `/dev/cron-expression-generator` |
| Unix timestamp converter (also epoch converter) | `/dev/unix-timestamp-converter` |
| SQL formatter | `/dev/sql-formatter` |
| HEIC to PNG converter | `/convert/heic-to-png` |
| HEIC to PDF converter | `/convert/heic-to-pdf` |
| Excel to PDF converter | `/convert/excel-to-pdf` |
| PNG to JPG converter | `/convert/png-to-jpg` |
| Mm to inches calculator (also millimeters to inches / mm to in converter) | `/convert/mm-to-inches-calculator` |
| Watts to amps (also watts to amps calculator / amps to watts) | `/convert/watts-to-amps` |
| Pythagorean theorem calculator (also pythagorean calculator / hypotenuse calculator / right triangle calculator) | `/math/pythagorean-theorem-calculator` |
| Soft wash mix calculator (also softwash / house wash mix calculator) | `/home/soft-wash-mix-calculator` |
| House sq-ft estimator (also house square footage estimator) | `/home/house-sq-ft-estimator` |
| Vinyl siding cleanability checker | `/home/vinyl-siding-cleanability` |
| Voltage drop calculator | `/home/voltage-drop-calculator` |
| Roof algae severity quiz (also roof algae quiz) | `/home/roof-algae-severity` |

Hubs: `/` · `/finance` · `/seo` · `/dev` · `/convert` · `/home`

## Local development

```bash
npm install
npm test
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## GitHub Pages

Pushes to `main` and pull requests run `.github/workflows/pages.yml`, which builds a Next.js static export (`output: 'export'`), runs `npm test`, and checks the build output for trailing slashes (homepage `/` only), sitemap URLs that resolve to a built page, exact canonical/sitemap matches, and `FAQPage` JSON-LD on every tool page. Deploy and IndexNow run only on `main`, uploading the `out/` folder with `actions/deploy-pages`.
Custom domain is `ateamkit.com` via `public/CNAME`; enable Pages once (Settings → Pages → GitHub Actions) after merge.
Enforce HTTPS must stay on so `http://ateamkit.com/*` 301s to the matching `https://ateamkit.com/` URL (www already 301s to apex). The Pages certificate is approved for `ateamkit.com` and `www.ateamkit.com`. GitHub Pages has no `_redirects` / `_headers`; do not add a second host. Enable with Settings → Pages → Enforce HTTPS, or `scripts/enforce-pages-https.sh` (official API is `PUT /repos/ateamowner/tool-factory/pages` with `{"https_enforced":true}`; needs `pages=write` and `administration=write`).
Canonical URLs, `sitemap.xml`, and `robots.txt` use `https://ateamkit.com` (the Vercel host can keep serving the same build until cutover). Homepage sitemap `<loc>` and canonical are `https://ateamkit.com/`; hubs and tools omit a trailing slash to match live URLs. `robots.txt` includes `Sitemap: https://ateamkit.com/sitemap.xml`.
IndexNow key file is `https://ateamkit.com/78d30441c01d40bff5f9c5bd2ec23255.txt` (text/plain). The Pages workflow pings Bing IndexNow with sitemap URLs after deploy. Add `ateamkit.com` in Bing Webmaster Tools; the IndexNow key file is the verify path — do not invent Bing or Google HTML verify codes.
Add a tool the same way as today: register it in `src/lib/tools.ts`, then add `src/app/<category>/<slug>/page.tsx` with FAQ + `FAQPage` JSON-LD (client-side only).
Ads stay placeholders. Do not invent AdSense IDs.

Household soft-wash tools share one quote form. It POSTs JSON to `NEXT_PUBLIC_LEAD_FORM_ENDPOINT` when that env var is set. The Pages workflow reads repo Actions variable `NEXT_PUBLIC_LEAD_FORM_ENDPOINT` at build time (`vars.NEXT_PUBLIC_LEAD_FORM_ENDPOINT`) and passes it into `npm run build`. Set that variable to the Formspree form endpoint (Settings → Secrets and variables → Actions → Variables). Do not commit the Formspree URL. Without the variable, submit stores the lead in `localStorage` under `ateamkit:soft-wash-quote-leads` and opens a `mailto:` draft so the payload is reviewable. Mix math stays client-side either way.

## Rules

- Every tool page ships visible FAQ plus `FAQPage` JSON-LD.
- Do not publish a second page for a keyword that already has its own URL.
- Tools are 100% client-side.
