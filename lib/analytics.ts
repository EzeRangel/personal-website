"use client";

import { sendGAEvent } from "@next/third-parties/google";

export type AnalyticsEvent =
  | "email_click"
  | "email_copy"
  | "social_click"
  | "case_open"
  | "case_read"
  | "case_link_click"
  | "client_link_click"
  | "product_link_click"
  | "next_project_click"
  | "article_read"
  // /services funnel. Source: "/services: arquitectura, copy y medición v1".
  | "services_view"
  | "offer_view"
  | "offer_click"
  | "cta_click"
  | "faq_open"
  | "form_start"
  | "offer_change"
  | "form_error"
  | "form_submit"
  | "form_fail"
  | "booking_click"
  | "booking_complete";

type Params = Record<string, string | number>;

let enabled = false;
// Page-view events fired before consent (or before GA loads) wait here, and are sent once
// analytics is enabled on the same page. Without consent they are never sent.
let pending: { event: AnalyticsEvent; params: Params }[] = [];

export function setAnalyticsEnabled(value: boolean) {
  enabled = value;
  if (!value) return;
  const queued = pending;
  pending = [];
  for (const item of queued) sendGAEvent("event", item.event, item.params);
}

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (!enabled) return;
  sendGAEvent("event", event, params);
}

// For events that describe the page itself (services_view, booking_complete): sent now if
// analytics is on, or later on this page if the visitor accepts.
export function trackWhenEnabled(event: AnalyticsEvent, params: Params = {}) {
  if (enabled) {
    sendGAEvent("event", event, params);
    return;
  }
  pending.push({ event, params });
}

// Forget queued page events when the page changes (client navigation).
export function clearPendingEvents() {
  pending = [];
}
