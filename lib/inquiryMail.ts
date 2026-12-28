import { site } from "@/config/site";
import { services } from "@/config/services";
import { format, getMessages, type Locale } from "@/lib/i18n";
import type { Inquiry } from "@/lib/inquiry";
import { allowAutoReply } from "@/lib/inquiryLimits";

// Sends the two emails of a /services request: the request to hey@ezerangel.com and the
// auto-reply to the visitor, in the page's language.
//
// PENDING: the email provider isn't decided yet. This sends through Resend's HTTP API when
// RESEND_API_KEY is set (no SDK needed); to switch providers, replace `send` only.
// Without a key: in development the emails are printed to the server log and the form succeeds;
// in production the form shows its error message, which points to the email address.
// The phone notification (reply in under an hour) should hang off the same request.

type Mail = { to: string; subject: string; text: string; replyTo?: string };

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
      from: process.env.INQUIRY_FROM ?? `${site.name} <${site.email}>`,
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

// The auto-reply goes to an address nobody has verified, so it never carries the visitor's message,
// and it isn't sent when the name could be a link or an advert.
function isPlainName(name: string): boolean {
  return /^[\p{L}\p{M}'’.\- ]{1,60}$/u.test(name) && !/\.\S/.test(name);
}

export async function deliverInquiry({ inquiry, locale, utm }: { inquiry: Inquiry; locale: Locale; utm: Record<string, string> }): Promise<{ replied: boolean }> {
  const copy = getMessages(locale).services;
  const en = getMessages("en").services;
  const name = oneLine(inquiry.name);
  const offer = inquiry.offer === "none" ? "none" : `${inquiry.offer} (${en.offers.items[inquiry.offer].name})`;
  const utmLines = Object.entries(utm).map(([key, value]) => `${key}: ${oneLine(value)}`);

  const request: Mail = {
    to: site.email,
    replyTo: inquiry.email,
    subject: oneLine(`/services · ${name} · ${inquiry.offer} · ${inquiry.budget}`),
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

  const reply = copy.autoReply;
  const autoReply: Mail = {
    to: inquiry.email,
    replyTo: site.email,
    subject: oneLine(format(reply.subject, { name })),
    text: [
      format(reply.greeting, { name }),
      ...(services.bookingUrl ? ["", format(reply.booking, { link: services.bookingUrl })] : []),
      "",
      reply.signature,
    ].join("\n"),
  };

  // The request matters most: if it fails, the visitor sees the error and writes by email.
  await send(request);
  if (!isPlainName(name) || !allowAutoReply()) return { replied: false };
  try {
    await send(autoReply);
    return { replied: true };
  } catch (error) {
    console.error("services form: auto-reply failed", error);
    return { replied: false };
  }
}
