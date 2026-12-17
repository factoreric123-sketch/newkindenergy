import { createFileRoute } from "@tanstack/react-router";

// Contact form endpoint. The form on the home page posts JSON here, and this sends it to
// info@renewkind.com through Resend. Needs the RESEND_API_KEY secret set in Lovable.

const MAX_BODY_BYTES = 12000;

type ContactBody = {
  first_name?: unknown;
  last_name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  permission?: unknown;
  company_website?: unknown;
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

async function handleContact(request: Request) {
  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ error: "Please submit the form using the website." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "Your message is too long." }, 413);

  let body: ContactBody;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "The form submission was not valid." }, 400);
  }

  // Honeypot: silently accept bot submissions without sending email.
  if (clean(body.company_website, 200)) return json({ ok: true });

  const firstName = clean(body.first_name, 60);
  const lastName = clean(body.last_name, 60);
  const name = `${firstName} ${lastName}`.trim();
  const email = clean(body.email, 254);
  const phone = clean(body.phone, 30);
  const message = clean(body.message, 3000);
  const permission = body.permission === true;

  if (!firstName || !lastName || !email || !permission) {
    return json({ error: "Please complete the required fields and consent checkbox." }, 400);
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return json({ error: "Please enter a valid email address." }, 400);
  }
  if (phone && !/^[0-9+().\-\s]{7,30}$/.test(phone)) {
    return json({ error: "Please enter a valid phone number or leave it blank." }, 400);
  }

  // The key saved as the Resend_api_renew secret; the connector-managed RESEND_API_KEY is a fallback.
  const apiKey = process.env["Resend_api_renew"] || process.env["RESEND_API_KEY"];
  if (!apiKey) {
    console.error("No Resend API key secret is set");
    return json({ error: "Email delivery is not configured yet. Please try again later." }, 503);
  }

  const text = [
    "New RenewKind website inquiry",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "Not provided"}`,
    "",
    "Message:",
    message || "No additional message provided.",
    "",
    "Contact permission: Yes",
  ].join("\n");

  let resendResponse: Response;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "RenewKind Website <contact@renewkind.com>",
        to: ["info@renewkind.com"],
        reply_to: email,
        subject: `RenewKind website inquiry from ${name}`,
        text,
      }),
    });
  } catch (error) {
    console.error("Could not reach Resend", error);
    return json({ error: "Email service could not be reached. Please try again later." }, 502);
  }

  const result = await resendResponse.json().catch(() => ({}));

  if (!resendResponse.ok) {
    // Keep provider details out of the public response; they go to the server logs.
    console.error("Resend API returned", resendResponse.status, JSON.stringify(result));
    return json(
      { error: "We could not send your message right now. Please try again later." },
      502,
    );
  }

  const emailId = typeof (result as { id?: unknown }).id === "string" ? (result as { id: string }).id : "";
  console.log("Resend accepted the inquiry", emailId);

  return json({ ok: true });
}

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: ({ request }) => handleContact(request),
    },
  },
});
