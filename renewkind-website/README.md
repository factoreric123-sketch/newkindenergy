# RenewKind Energy Company — website redesign

This is the static RenewKind website updated from the instructions in `Website Updates (1).pdf`. It uses plain HTML, CSS, and vanilla JavaScript, with no build step.

## Files

- `index.html` — page content and metadata
- `styles.css` — responsive styles
- `script.js` — mobile navigation, ZIP-code message, and contact-form submission
- `worker.js` — existing Cloudflare Worker contact endpoint source (unchanged)
- `renewkind-logo.png` — supplied RenewKind logo
- `favicon.svg` — browser tab icon
- `renewable-farms.jpg` — AI-generated wind/solar landscape image
- `fossil-plant.jpg` — AI-generated fossil-fuel plant image

## Preview locally

Run from this directory:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Deploy

Commit and push the files in this folder to the existing GitLab website repository and deploy with your current Cloudflare Pages setup. Keep all listed static assets together in the site root. The redesign does not require a frontend build step.

The contact form remains connected to the existing Worker endpoint configured in `script.js`. The Worker source is included for reference but has not been changed or redeployed by this redesign. Keep `RESEND_API_KEY` stored as a Cloudflare secret, never in the website files. Preserve Google Workspace DNS records when managing Resend sending records.

## ZIP-code starter behavior

The ZIP field validates a five-digit ZIP code and then displays the current “no plans yet” message. It intentionally does not navigate to an enrollment form because the PDF says no plans are available yet and asks for the note to appear for now. When enrollment is ready, connect the ZIP submit handler to the actual availability lookup and sign-up flow.

## Source notes for the energy statistics

The PDF suggested tree, driving-mile, and household CO2 equivalencies, including a draft claim of 1,000 lb CO2 per year and 1,400 trees. These claims are not presented as guaranteed household benefits: a retail renewable supply product's impact depends on the product's sourcing, accounting, and actual supply terms. Instead, the Green Energy Solution section uses industry-wide figures from the International Renewable Energy Agency (IRENA):

- 91% of newly commissioned utility-scale renewable projects in 2024 had lower levelized cost of electricity than the cheapest new fossil-fuel alternative.
- Global weighted-average utility-scale solar PV electricity cost fell 90% from 2010 to 2024.
- Renewable power generation avoided an estimated $467 billion in fossil-fuel costs worldwide in 2024.

Primary source: IRENA, *Renewable Power Generation Costs in 2024* — https://www.irena.org/Digital-Report/Renewable-Power-Generation-Costs-in-2024

EPA explains that avoided-electricity emissions estimates depend on the regional grid and marginal emission factors, and that its equivalencies are approximate: 
- EPA Greenhouse Gas Equivalencies Calculator — https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator
- EPA Calculations and References — https://www.epa.gov/energy/greenhouse-gas-equivalencies-calculator-calculations-and-references
- EPA eGRID data — https://www.epa.gov/egrid/detailed-data

These source links are in this README for internal review; they are not displayed as external links on the public website, per the redesign notes.

## Before launch

- Confirm final customer-facing product wording with your supply partner and applicable NY/NJ regulatory requirements.
- When actual renewable product details and a defensible emissions-accounting method are available, consider publishing a clearly qualified estimate for household emissions impact.
- Test the live contact form at `https://renewkind.com` and verify delivery to `info@renewkind.com`.
