export type LoanPurpose = "rent_utilities" | "vehicle_repair" | "medical_bills" | "debt_consolidation" | "moving" | "other";
export type EmploymentType = "full_time" | "part_time" | "self_employed" | "retired" | "benefits_disability" | "not_employed";
export type HousingStatus = "rent" | "own";

export interface LeadFormValues {
  loan_purpose: LoanPurpose | "";
  housing_status: HousingStatus | "";
  employment_type: EmploymentType | "";
  monthly_income: string;
  dob: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  zip: string;
  terms_consent: boolean;
  calls_texts_consent: boolean;
  website: string;
}

export interface TrackingData {
  page_url: string;
  referrer: string;
  user_agent: string;
  form_version: string;
  consent_version: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  list: string;
  sid: string;
  cid: string;
}
