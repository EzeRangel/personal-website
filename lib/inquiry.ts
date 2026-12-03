// /services form: fields and validation, shared by the form (client) and the Server Action.
import { budgetRanges, isOfferChoice, type BudgetRange, type OfferChoice } from "@/config/services";

export const fieldOrder = ["name", "email", "idea", "budget"] as const;
export type Field = (typeof fieldOrder)[number];
export type FieldError = "missing" | "invalid";
export type FieldErrors = Partial<Record<Field, FieldError>>;

export const ideaMinLength = 20;
const maxLength = { name: 200, email: 254, idea: 5000 };

export type Inquiry = {
  name: string;
  email: string;
  idea: string;
  budget: BudgetRange;
  offer: OfferChoice;
};

export type InquiryValues = Record<Field, string>;

// Deliberately loose: one @, something on both sides, a dot in the domain.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateField(field: Field, raw: string): FieldError | undefined {
  const value = raw.trim();
  switch (field) {
    case "name":
      return value ? undefined : "missing";
    case "email":
      if (!value) return "missing";
      return emailPattern.test(value) && value.length <= maxLength.email ? undefined : "invalid";
    case "idea":
      return value.length >= ideaMinLength ? undefined : "missing";
    case "budget":
      return (budgetRanges as readonly string[]).includes(value) ? undefined : "missing";
  }
}

export function validate(values: InquiryValues): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of fieldOrder) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export function parseInquiry(values: InquiryValues, offer: unknown): Inquiry | null {
  if (Object.keys(validate(values)).length > 0) return null;
  return {
    name: values.name.trim().slice(0, maxLength.name),
    email: values.email.trim(),
    idea: values.idea.trim().slice(0, maxLength.idea),
    budget: values.budget.trim() as BudgetRange,
    offer: isOfferChoice(offer) ? offer : "none",
  };
}
