"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, useTransition } from "react";
import { sendInquiry, sendInquiryForm } from "@/app/[locale]/services/actions";
import { offerEvent } from "@/components/services/OfferLink";
import { budgetRanges, isOfferChoice, offerIds, type OfferChoice, type OfferId } from "@/config/services";
import { track } from "@/lib/analytics";
import { fieldOrder, validate, validateField, type Field, type FieldErrors, type InquiryValues } from "@/lib/inquiry";
import { format, type Locale, type Messages } from "@/lib/i18n";

type Copy = Messages["services"]["form"];
type Status = "idle" | "sending" | "done" | "fail";

const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const utmStorageKey = "er-utm";
const emptyValues: InquiryValues = { name: "", email: "", idea: "", budget: "" };

// UTM tags of the visit, kept for the session so they reach the request even after
// the visitor moves around the page.
function sessionUtm(): Record<string, string> {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = Object.fromEntries(utmKeys.filter((key) => params.get(key)).map((key) => [key, params.get(key)!]));
    if (Object.keys(fromUrl).length > 0) {
      sessionStorage.setItem(utmStorageKey, JSON.stringify(fromUrl));
      return fromUrl;
    }
    return JSON.parse(sessionStorage.getItem(utmStorageKey) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

export function InquiryForm({
  locale,
  copy,
  offerNames,
  email,
  privacyHref,
  bookingUrl,
}: {
  locale: Locale;
  copy: Copy;
  offerNames: Record<OfferId, string>;
  email: string;
  privacyHref: string;
  bookingUrl: string;
}) {
  // `posted` is only set when the form was sent without JavaScript (or before hydration): the
  // server renders the page again with the answer. With JavaScript, onSubmit handles everything.
  const [posted, formAction] = useActionState(sendInquiryForm, null);
  const postedErrors: FieldErrors = posted?.result.status === "invalid" ? posted.result.errors : {};
  const [values, setValues] = useState<InquiryValues>(posted?.values ?? emptyValues);
  const [errors, setErrors] = useState<FieldErrors>(postedErrors);
  const [summary, setSummary] = useState<Field[]>(fieldOrder.filter((field) => postedErrors[field]));
  const [offer, setOffer] = useState<OfferChoice>(posted?.offer ?? "none");
  const [changing, setChanging] = useState(false);
  const [status, setStatus] = useState<Status>(
    posted?.result.status === "ok" ? "done" : posted?.result.status === "fail" ? "fail" : "idle",
  );
  const [sentName, setSentName] = useState(posted?.values.name.trim() ?? "");
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [, startTransition] = useTransition();
  const started = useRef(false);
  const dirty = useRef(new Set<Field>());
  const submitted = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const selectRef = useRef<HTMLSelectElement>(null);

  // The chosen offer comes from ?offer= (offer buttons, links from other pages) and from
  // the offer buttons on this page, which don't reload it.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("offer");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only readable after hydration
    if (isOfferChoice(fromUrl)) setOffer(fromUrl);
    setUtm(sessionUtm());
    const onOffer = (event: Event) => {
      const next = (event as CustomEvent<OfferId>).detail;
      if (isOfferChoice(next)) {
        setOffer(next);
        setChanging(false);
      }
    };
    window.addEventListener(offerEvent, onOffer);
    return () => window.removeEventListener(offerEvent, onOffer);
  }, []);

  useEffect(() => {
    if (changing) selectRef.current?.focus();
  }, [changing]);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  const onChange = (field: Field, value: string) => {
    if (!started.current) {
      started.current = true;
      track("form_start", { offer_id: offer });
    }
    dirty.current.add(field);
    setValues((current) => ({ ...current, [field]: value }));
    // A radio is a choice, not typing: a pick clears the budget error at once.
    if (field === "budget") setErrors((current) => ({ ...current, budget: undefined }));
  };

  // Checked when leaving a field (not while typing), once the visitor has touched it or tried to send.
  const onBlur = (field: Field) => {
    if (!dirty.current.has(field) && !submitted.current) return;
    setErrors((current) => ({ ...current, [field]: validateField(field, values[field]) }));
  };

  const changeOffer = (next: string) => {
    if (!isOfferChoice(next)) return;
    if (next !== offer) track("offer_change", { from_offer: offer, to_offer: next });
    setOffer(next);
    setChanging(false);
    const url = new URL(window.location.href);
    if (next === "none") url.searchParams.delete("offer");
    else url.searchParams.set("offer", next);
    window.history.replaceState(window.history.state, "", url);
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    submitted.current = true;
    const found = validate(values);
    const invalid = fieldOrder.filter((field) => found[field]);
    setErrors(found);
    setSummary(invalid);
    if (invalid.length > 0) {
      track("form_error", { error_fields: invalid.join(","), error_count: invalid.length });
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const data = new FormData(event.currentTarget);
    setStatus("sending");
    startTransition(async () => {
      try {
        const result = await sendInquiry(data);
        if (result.status === "ok") {
          track("form_submit", { offer_id: offer, budget_range: values.budget, locale });
          setSentName(values.name.trim());
          setStatus("done");
        } else if (result.status === "invalid") {
          const fields = fieldOrder.filter((field) => result.errors[field]);
          setErrors(result.errors);
          setSummary(fields);
          setStatus("idle");
          track("form_error", { error_fields: fields.join(","), error_count: fields.length });
          requestAnimationFrame(() => summaryRef.current?.focus());
        } else {
          track("form_fail", { reason: result.reason });
          setStatus("fail");
        }
      } catch {
        track("form_fail", { reason: "network" });
        setStatus("fail");
      }
    });
  };

  if (status === "done") {
    return (
      <div className="sv-done" aria-live="polite">
        <h3 ref={doneRef} tabIndex={-1} autoFocus={posted !== null}>
          {format(copy.success.title, { name: sentName })}
        </h3>
        <p className="er-body">{copy.success.text}</p>
        <div className="sv-done__invite">
          {bookingUrl && (
            <>
              <p className="er-body">{copy.success.invite}</p>
              <a className="er-btn er-btn--primary" href={bookingUrl} data-track="booking_click" data-track-location="success">
                {copy.success.book} <span className="er-btn__arrow" aria-hidden="true">→</span>
              </a>
            </>
          )}
          <a className="sv-textlink" href="#offers">
            {copy.success.back}
          </a>
        </div>
      </div>
    );
  }

  const describedBy = (field: Field, help?: string) =>
    [help, errors[field] ? `f-${field}-err` : undefined].filter(Boolean).join(" ") || undefined;
  const errorText = (field: Field) => {
    const error = errors[field];
    if (!error) return null;
    const text = field === "email" && error === "invalid" ? copy.email.invalid : copy[field].missing;
    return (
      <p className="sv-err" id={`f-${field}-err`}>
        {text}
      </p>
    );
  };
  const visibleSummary = summary.filter((field) => errors[field]);
  const [failBefore, failAfter] = copy.serverError.split("{email}");

  return (
    <form className="sv-form" aria-label={copy.ariaLabel} noValidate action={formAction} onSubmit={onSubmit}>
      {visibleSummary.length > 0 && (
        <div className="sv-summary" role="alert" tabIndex={-1} autoFocus={posted !== null} ref={summaryRef}>
          <p>{visibleSummary.length === 1 ? copy.summary.one : format(copy.summary.other, { count: visibleSummary.length })}</p>
          <ul>
            {visibleSummary.map((field) => (
              <li key={field}>
                <a href={`#f-${field}`}>{copy[field].label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {changing ? (
        <p className="sv-offerline">
          <label className="er-sr" htmlFor="f-offer">
            {copy.offerLine.select}
          </label>
          <select
            id="f-offer"
            ref={selectRef}
            value={offer}
            onChange={(event) => changeOffer(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setChanging(false);
            }}
          >
            {offerIds.map((id) => (
              <option key={id} value={id}>
                {offerNames[id]}
              </option>
            ))}
            <option value="none">{copy.offerLine.notSure}</option>
          </select>
        </p>
      ) : offer === "none" ? (
        <p className="sv-offerline">{copy.offerLine.none}</p>
      ) : (
        <p className="sv-offerline">
          {copy.offerLine.chosen} <strong>{offerNames[offer]}.</strong>
          <button type="button" onClick={() => setChanging(true)}>
            {copy.offerLine.change}
          </button>
        </p>
      )}

      <input type="hidden" name="offer" value={offer} />
      <input type="hidden" name="locale" value={locale} />
      {Object.entries(utm).map(([key, value]) => (
        <input key={key} type="hidden" name={key} value={value} />
      ))}
      <div className="sv-hp" aria-hidden="true">
        <label>
          {copy.honeypot}
          {/* Name and label that autofill doesn't recognise; the data attributes are for password managers. */}
          <input
            type="text"
            name="er_check"
            tabIndex={-1}
            autoComplete="off"
            data-1p-ignore
            data-bwignore
            data-lpignore="true"
            data-form-type="other"
          />
        </label>
      </div>

      <div className="sv-field">
        <label htmlFor="f-name">{copy.name.label}</label>
        <input
          className="sv-input"
          id="f-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(event) => onChange("name", event.target.value)}
          onBlur={() => onBlur("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name")}
        />
        {errorText("name")}
      </div>

      <div className="sv-field">
        <label htmlFor="f-email">{copy.email.label}</label>
        <p className="sv-help" id="f-email-help">
          {copy.email.help}
        </p>
        <input
          className="sv-input"
          id="f-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={(event) => onChange("email", event.target.value)}
          onBlur={() => onBlur("email")}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describedBy("email", "f-email-help")}
        />
        {errorText("email")}
      </div>

      <div className="sv-field">
        <label htmlFor="f-idea">{copy.idea.label}</label>
        <p className="sv-help" id="f-idea-help">
          {copy.idea.help}
        </p>
        <textarea
          className="sv-input"
          id="f-idea"
          name="idea"
          rows={4}
          value={values.idea}
          onChange={(event) => onChange("idea", event.target.value)}
          onBlur={() => onBlur("idea")}
          aria-invalid={errors.idea ? true : undefined}
          aria-describedby={describedBy("idea", "f-idea-help")}
        />
        {errorText("idea")}
      </div>

      <fieldset className="sv-fieldset" id="f-budget" aria-describedby={describedBy("budget", "f-budget-help")}>
        <legend>{copy.budget.label}</legend>
        <p className="sv-help" id="f-budget-help">
          {copy.budget.help}
        </p>
        <div className={errors.budget ? "sv-radios sv-radios--invalid" : "sv-radios"}>
          {budgetRanges.map((range) => (
            <label key={range} className="sv-radio">
              <input
                type="radio"
                name="budget"
                value={range}
                checked={values.budget === range}
                onChange={() => onChange("budget", range)}
              />
              <span>{copy.budget.options[range]}</span>
            </label>
          ))}
        </div>
        {errorText("budget")}
      </fieldset>

      {status === "fail" && (
        <p className="sv-fail" role="alert" tabIndex={-1} autoFocus={posted !== null}>
          {failBefore}
          <a className="er-link" href={`mailto:${email}`} data-track="email_click" data-track-location="contact">
            {email}
          </a>
          {failAfter}
        </p>
      )}

      <div className="sv-submit">
        <button className="er-btn er-btn--primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? (
            copy.sending
          ) : (
            <>
              {copy.submit} <span className="er-btn__arrow" aria-hidden="true">→</span>
            </>
          )}
        </button>
        <p className="er-small">
          {copy.privacy}{" "}
          <Link className="er-link" href={privacyHref}>
            {copy.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
