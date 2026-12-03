"use server";

import { deliverInquiry } from "@/lib/inquiryMail";
import { parseInquiry, validate, type FieldErrors, type InquiryValues } from "@/lib/inquiry";
import { isLocale } from "@/lib/i18n";

export type InquiryResult =
  | { status: "ok" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "fail"; reason: "server" };

const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

// Validates again on the server: the client checks are for the visitor, these are the real ones.
export async function sendInquiry(formData: FormData): Promise<InquiryResult> {
  // Honeypot: a filled "website" field is a bot. Answer as if it worked and send nothing.
  if (text(formData, "website").trim() !== "") return { status: "ok" };

  const values: InquiryValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    idea: text(formData, "idea"),
    budget: text(formData, "budget"),
  };
  const inquiry = parseInquiry(values, text(formData, "offer"));
  if (!inquiry) return { status: "invalid", errors: validate(values) };

  const localeValue = text(formData, "locale");
  const locale = isLocale(localeValue) ? localeValue : "en";
  const utm = Object.fromEntries(
    utmKeys.map((key) => [key, text(formData, key).slice(0, 200)] as const).filter(([, value]) => value !== ""),
  );

  try {
    await deliverInquiry({ inquiry, locale, utm });
    return { status: "ok" };
  } catch (error) {
    console.error("services form: delivery failed", error);
    return { status: "fail", reason: "server" };
  }
}

// Same action for the form's `action` prop, so the form still posts before the page hydrates.
export async function sendInquiryForm(formData: FormData): Promise<void> {
  await sendInquiry(formData);
}
