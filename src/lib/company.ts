// Single source of truth for company / contact details shown on the site.
// Update these values once and every legal page and the footer will follow.
export const COMPANY = {
  brandName: "QuickCash",
  legalName: "QuickCash Financial Services LLC",
  address: "123 Business Street, Suite 100, New York, NY 10001, USA",
  phone: "+1 (800) 555-0142",
  phoneHref: "tel:+18005550142",
  supportEmail: "support@quickcash.example",
  privacyEmail: "privacy@quickcash.example",
  complianceEmail: "compliance@quickcash.example",
  supportHours: "Monday–Friday, 9:00 AM–5:00 PM Eastern Time (ET)",
  governingState: "the State of New York",
  responseTime: "two (2) business days",
} as const;

export type CompanyKey = keyof typeof COMPANY;

/** Replaces `{{key}}` tokens in a string with values from COMPANY. */
export function fillCompany(text: string): string {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    key in COMPANY ? COMPANY[key as CompanyKey] : match,
  );
}
