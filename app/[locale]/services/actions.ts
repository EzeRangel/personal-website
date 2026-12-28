"use server";

import { headers } from "next/headers";
import { deliverInquiry } from "@/lib/inquiryMail";
import { allowRequest } from "@/lib/inquiryLimits";
import { parseInquiry, validate, type FieldErrors, type InquiryValues } from "@/lib/inquiry";
import { isOfferChoice, type OfferChoice } from "@/config/services";
import { isLocale } from "@/lib/i18n";

export type InquiryResult =
  | { status: "ok" }
  | { status: "invalid"; errors: FieldErrors }
  | { status: "fail"; reason: "server" | "limit" };

// What the form needs to render its answer when it was posted without JavaScript.
export type PostedInquiry = { result: InquiryResult; values: InquiryValues; offer: OfferChoice };

const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function inquiryValues(formData: FormData): InquiryValues {
  return {
    name: text(formData, "name"),
    email: text(formData, "email"),
    idea: text(formData, "idea"),
    budget: text(formData, "budget"),
  };
}

// Validates again on the server: the client checks are for the visitor, these are the real ones.
export async function sendInquiry(formData: FormData): Promise<InquiryResult> {
  const values = inquiryValues(formData);
  const inquiry = parseInquiry(values, text(formData, "offer"));
  if (!inquiry) return { status: "invalid", errors: validate(values) };

  // Vercel sets x-forwarded-for itself, so a visitor can't fake it there.
  const visitor = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allowRequest(visitor)) return { status: "fail", reason: "limit" };

  const localeValue = text(formData, "locale");
  const locale = isLocale(localeValue) ? localeValue : "en";
  const utm = Object.fromEntries(
    utmKeys.map((key) => [key, text(formData, key).slice(0, 200)] as const).filter(([, value]) => value !== ""),
  );

  // Honeypot: usually a bot, but autofill can fill it too. The request is marked, never dropped.
  const suspicious = text(formData, "er_check").trim() !== "";

  try {
    await deliverInquiry({ inquiry, locale, utm, suspicious });
    return { status: "ok" };
  } catch (error) {
    console.error("services form: delivery failed", error);
    return { status: "fail", reason: "server" };
  }
}

// Same action for the form's `action` prop, so the form still works without JavaScript or before
// the page hydrates. The answer comes back through useActionState.
export async function sendInquiryForm(_previous: PostedInquiry | null, formData: FormData): Promise<PostedInquiry> {
  const offer = text(formData, "offer");
  return { result: await sendInquiry(formData), values: inquiryValues(formData), offer: isOfferChoice(offer) ? offer : "none" };
}
