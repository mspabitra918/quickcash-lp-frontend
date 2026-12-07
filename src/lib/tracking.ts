import type { TrackingData } from "./types";

export function getTrackingData(): TrackingData {
  if (typeof window === "undefined") throw new Error("Tracking is only available in the browser.");
  const params = new URLSearchParams(window.location.search);
  return {
    page_url: window.location.href,
    referrer: document.referrer || "",
    user_agent: navigator.userAgent,
    form_version: process.env.NEXT_PUBLIC_FORM_VERSION || "v1.0",
    consent_version: process.env.NEXT_PUBLIC_CONSENT_VERSION || "LEGAL-APPROVED-VERSION-REQUIRED",
    utm_source: params.get("utm_source") || "",
    utm_medium: params.get("utm_medium") || "",
    utm_campaign: params.get("utm_campaign") || "",
    list: params.get("list") || params.get("sid") || "",
    sid: params.get("sid") || "",
    cid: params.get("cid") || "",
  };
}

export function trackEvent(event: string) {
  // Send only event names. Never send form values, DOB, income, email or phone to analytics.
  window.dispatchEvent(new CustomEvent("quickcash:analytics", { detail: { event } }));
}
