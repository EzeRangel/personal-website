import { site } from "@/config/site";
import { getMessages, type Locale } from "@/lib/i18n";
import type { Inquiry } from "@/lib/inquiry";

// Sends a /services request to hey@ezerangel.com. The visitor gets no email: the form itself confirms.
//
// This sends through Resend's HTTP API when RESEND_API_KEY is set (no SDK needed); to switch
// providers, replace `send` only.
// Without a key: in development the email is printed to the server log and the form succeeds;
// in production the form shows its error message, which points to the email address.
// The phone notification (reply in under an hour) should hang off the same request.

type Mail = { to: string; subject: string; text: string; replyTo?: string };

// Resend only sends from its verified domain, updates.ezerangel.com. Replies go to `replyTo`.
const defaultFrom = `${site.name} <hey@updates.ezerangel.com>`;

async function send(mail: Mail): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[services form] email not sent (no RESEND_API_KEY)\nTo: ${mail.to}\nSubject: ${mail.subject}\n\n${mail.text}\n`);
      return;
    }
    throw new Error("RESEND_API_KEY is not set");
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      from: process.env.INQUIRY_FROM ?? defaultFrom,
      to: [mail.to],
      subject: mail.subject,
      text: mail.text,
      ...(mail.replyTo && { reply_to: mail.replyTo }),
    }),
  });
  if (!response.ok) throw new Error(`Resend answered ${response.status}`);
}

// Header lines can't carry line breaks.
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function deliverInquiry({
  inquiry,
  locale,
  utm,
  suspicious,
}: {
  inquiry: Inquiry;
  locale: Locale;
  utm: Record<string, string>;
  suspicious: boolean; // the hidden honeypot field came filled
}): Promise<void> {
  const en = getMessages("en").services;
  const name = oneLine(inquiry.name);
  const offer = inquiry.offer === "none" ? "none" : `${inquiry.offer} (${en.offers.items[inquiry.offer].name})`;
  const utmLines = Object.entries(utm).map(([key, value]) => `${key}: ${oneLine(value)}`);

  const request: Mail = {
    to: site.email,
    replyTo: inquiry.email,
    subject: oneLine(`${suspicious ? "[posible spam] " : ""}/services · ${name} · ${inquiry.offer} · ${inquiry.budget}`),
    text: [
      `Name: ${name}`,
      `Email: ${inquiry.email}`,
      `Offer: ${offer}`,
      `Budget: ${en.form.budget.options[inquiry.budget]}`,
      `Language: ${locale}`,
      ...(utmLines.length > 0 ? ["", ...utmLines] : []),
      "",
      inquiry.idea,
    ].join("\n"),
  };

  await send(request);
}
