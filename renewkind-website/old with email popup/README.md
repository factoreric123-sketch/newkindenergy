# RenewKind Energy landing page

A lightweight static landing page built with HTML, CSS, and vanilla JavaScript. No build step or framework is required.

## Preview locally

From this folder, run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. Stop the server with Ctrl+C.

You can also open `index.html` directly, but using a local server more closely matches a deployed site.

## Deploy to Cloudflare Pages from GitLab

1. Push these files to your GitLab repository `renewkind-website`.
2. In Cloudflare Dashboard, open Workers & Pages and create a Pages project using Git integration. Connect GitLab and authorize access to `renewkind-website`.
3. Choose your production branch (usually `main`), select no framework, leave the build command blank, and set the build output directory to `.` (the repository root).
4. Test the generated `pages.dev` URL before connecting `renewkind.com`.
5. Add `renewkind.com` under the Pages project's Custom domains and follow Cloudflare's DNS instructions.

## Before launch

- The inquiry form validates the fields and opens a pre-addressed email draft to info@renewkind.com using the visitor’s email app. The visitor must press Send; this is not automatic website-to-inbox delivery. For reliable direct delivery without depending on a visitor’s email app, connect a trusted form service or secure backend.
- Replace any remaining placeholder or unconfirmed business details. No phone number or email address was invented.
- Environmental impact comparisons are intentionally illustrative, not numeric claims about RenewKind customers. Add numerical tree, driving-mile, household-electricity, or recycling equivalents only after estimating emissions avoided for a defined product and usage, and cite the methodology. The EPA Greenhouse Gas Equivalencies Calculator is linked in the Impact section: https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator
- Have the final supplier/renewable product descriptions and customer-facing enrollment language reviewed for accuracy and applicable regulatory requirements in New York and New Jersey.
- Google Fonts are loaded remotely; the page otherwise has no runtime dependencies.
