# RenewKind Energy landing page + contact email Worker

The website is plain HTML, CSS, and vanilla JavaScript. The contact form posts directly to a Cloudflare Worker endpoint, which sends the inquiry using Resend. Visitors do not need to open an email app.

## Website preview

From this folder, run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. The production form endpoint only accepts requests from `https://renewkind.com` and `https://www.renewkind.com`, so the live form will not send from localhost until you deliberately add a development origin to `worker.js`.

## Set up Resend

1. Create/sign in to a Resend account: https://resend.com/.
2. Add `renewkind.com` under Resend's Domains section.
3. Copy the DNS records Resend gives you into Cloudflare DNS exactly as shown. Add the sending-verification records; do not delete or replace Google Workspace MX records. If Resend gives you an SPF record at the root and one already exists, merge the mechanisms into a single SPF TXT record rather than creating multiple SPF records. Follow Resend's current instructions for DKIM and any return-path records.
4. Verify the domain in Resend.
5. Create a Resend API key with sending permission. Do not put it in website JavaScript or commit it to Git.

Resend/Cloudflare instructions: https://developers.cloudflare.com/workers/tutorials/send-emails-with-resend/

## Deploy the Worker

This folder includes `worker.js`, the Worker source. The existing Worker can be updated with this handler if it is dedicated to the contact endpoint; do not overwrite a Worker that currently serves other production functionality without reviewing it first.

1. In Cloudflare Dashboard, open Workers & Pages → `renewkind-website` → Settings → Variables and Secrets.
2. Add a **Secret** named `RESEND_API_KEY` and paste the Resend API key as its value.
3. Deploy the Worker code from `worker.js`. If using the dashboard editor, paste the contents of `worker.js` as the Worker code and deploy. If using Wrangler, create a Worker project containing this file as `src/index.js`, then run `npx wrangler secret put RESEND_API_KEY` and `npx wrangler deploy`.
4. The front-end currently calls `https://renewkind-website.stephen-991.workers.dev/api/contact`, based on the Worker URL shown in the Cloudflare screenshot. If the actual Worker URL differs, update `CONTACT_ENDPOINT` in `script.js`.
5. Deploy the updated static files to your existing website hosting.
6. Submit a test inquiry from `https://renewkind.com`. Confirm it arrives at `info@renewkind.com` and that replying to the message addresses the visitor (`reply_to` is the visitor's email).

## Security and operational notes

- `RESEND_API_KEY` must be a Cloudflare Secret, never a browser-side value or GitLab repository file.
- The Worker validates required fields, restricts the state selection, limits field lengths, checks the consent box, restricts browser origins, and includes a honeypot field. These are basic safeguards, not a complete rate-limiting or CAPTCHA solution. If spam becomes a problem, add Cloudflare Turnstile and/or rate limiting.
- CORS/origin checks are browser controls, not authentication; a determined attacker can call a public endpoint directly. Monitor Worker logs and Resend usage.
- The Worker sends from `RenewKind Website <contact@renewkind.com>` and sends to `info@renewkind.com`. The domain must be verified in Resend before sending will work.
- Do not remove Google Workspace MX records. Resend's sending DNS records can coexist with Workspace records; avoid duplicate root SPF records.
- The contact form collects only the fields shown and the visitor's explicit permission checkbox.

## Static website deployment

Keep `index.html`, `styles.css`, `script.js`, and `renewkind-logo.png` in your static site's root. The supplied RenewKind logo is used in the header, footer, and as the page icon. The email API is the separate Worker endpoint. No frontend build step is required.

## Before launch

- Replace any remaining placeholder or unconfirmed business details.
- Environmental impact comparisons are illustrative, not numerical claims about RenewKind customers. Add numerical equivalents only after estimating emissions avoided for a defined product and usage, and cite the methodology.
- Have final supplier/renewable product descriptions and customer-facing enrollment language reviewed for accuracy and applicable regulatory requirements in New York and New Jersey.
