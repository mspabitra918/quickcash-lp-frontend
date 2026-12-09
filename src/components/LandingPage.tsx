"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { isValidPhoneNumber, parsePhoneNumber } from "libphonenumber-js";
import type { z } from "zod";
import { leadSchema } from "@/lib/validation";
import { COMPANY } from "@/lib/company";
import { getTrackingData, trackEvent } from "@/lib/tracking";
import Link from "next/link";

type LeadFormInput = z.input<typeof leadSchema>;
type LeadFormOutput = z.output<typeof leadSchema>;

const purposes = [
  { value: "rent_utilities", label: "Rent or utilities", icon: "⌂" },
  { value: "vehicle_repair", label: "Vehicle repair", icon: "↗" },
  { value: "medical_bills", label: "Medical bills", icon: "+" },
  { value: "debt_consolidation", label: "Debt consolidation", icon: "⇄" },
  { value: "moving", label: "Moving", icon: "□" },
  { value: "other", label: "Other", icon: "•••" },
] as const;

const defaultValues: LeadFormInput = {
  loan_purpose: "",
  housing_status: "",
  employment_type: "",
  monthly_income: "",
  dob: "",
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
  zip: "",
  terms_consent: false,
  calls_texts_consent: false,
  website: "",
};

export default function LandingPage() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
  } = useForm<LeadFormInput, unknown, LeadFormOutput>({
    resolver: zodResolver(leadSchema),
    defaultValues,
    mode: "onTouched",
  });
  const purpose = watch("loan_purpose");
  const phoneValue = watch("phone");
  const steps = useMemo(
    () => ["Your goal", "A little about you", "Your details"],
    [],
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const email = params.get("email");
    if (email) setValue("email", email.slice(0, 254));
    trackEvent("page_view");
  }, [setValue]);

  const next = async () => {
    const fields: (keyof LeadFormInput)[] =
      step === 1
        ? ["loan_purpose"]
        : ["housing_status", "employment_type", "monthly_income", "dob"];
    const valid = await trigger(fields);
    if (valid) {
      trackEvent(step === 1 ? "step_1_complete" : "step_2_complete");
      setStep((s) => s + 1);
      setSubmitError("");
    }
  };

  const submit = async (values: LeadFormOutput) => {
    setSubmitting(true);
    setSubmitError("");
    try {
      const phone = parsePhoneNumber(values.phone, "US");
      if (!phone || !isValidPhoneNumber(values.phone, "US"))
        throw new Error("Enter a valid US phone number.");

      const tracking = getTrackingData();

      // IMPORTANT: Replace these placeholders with the exact
      // legally approved text before production.
      const CONSENT_TEXT = {
        terms_privacy:
          "By continuing, I agree to QuickCash's Terms of Service and Privacy Policy, and consent to receive electronic disclosures and communications.",
        email:
          "I agree to receive promotional emails, product updates, and special offers from QuickCash. I can unsubscribe at any time.",
        tcpa: "By providing my phone number and clicking submit, I consent to receive automated calls and text messages (SMS/MMS) from or on behalf of QuickCash at the number provided, including via an automatic telephone dialing system or prerecorded voice, for account updates and marketing purposes. Consent is not a condition of purchase or loan approval. Message and data rates may apply. Reply STOP to opt out or HELP for help.",
      };

      const payload = {
        first_name: values.first_name.trim(),
        last_name: values.last_name.trim(),
        email: values.email.trim().toLowerCase(),
        phone: phone.number,
        zip: values.zip,
        loan_purpose: values.loan_purpose,
        dob: values.dob,
        monthly_income: Number(values.monthly_income),
        employment_type: values.employment_type,
        housing_status: values.housing_status,

        terms_privacy_consent: Boolean(values.terms_consent),
        email_consent: Boolean(values.terms_consent),
        tcpa_consent: Boolean(values.calls_texts_consent),

        consent_text: {
          terms_privacy: CONSENT_TEXT.terms_privacy,
          email: CONSENT_TEXT.email,
          tcpa: values.calls_texts_consent ? CONSENT_TEXT.tcpa : "",
        },

        consent_version: tracking.consent_version,

        // Tracking fields must be at the root level
        page_url: tracking.page_url,
        referrer: tracking.referrer || "",
        utm_source: tracking.utm_source || "",
        utm_medium: tracking.utm_medium || "",
        utm_campaign: tracking.utm_campaign || "",
        list_id: tracking.list || "",
        sid: tracking.sid || "",
        cid: tracking.cid || "",

        form_version: tracking.form_version || "v1.0",
        website: values.website || "",
      };

      const base = process.env.NEXT_PUBLIC_API_URL;
      if (!base)
        throw new Error(
          "The API URL is not configured. Set NEXT_PUBLIC_API_URL.",
        );
      const response = await fetch(`${base}/lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok)
        throw new Error(
          result.message ||
            "We couldn't submit your request. Please try again.",
        );
      trackEvent("submit_success");
      setSubmitted(true);
    } catch (error) {
      trackEvent("submit_error");
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fieldError = (name: keyof LeadFormInput) =>
    errors[name]?.message as string | undefined;

  // Helper to format digits into (XXX) XXX-XXXX
  const formatUSPhone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 10);
    if (digits.length === 0) return "";
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="QuickCash home">
          <span className="brand-mark">q</span> quickcash
        </a>
        <span className="secure-note">
          <span className="lock">▣</span> Secure application
        </span>
      </header>
      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> A simpler way to get started
          </div>
          <h1>
            Rent due? Car in the shop? <em>Get the cash you need, fast.</em>
          </h1>
          <p className="hero-subtitle">
            Tell us what the money is for. It takes about two minutes, and every
            credit type can apply.
          </p>
          <div className="trust-points">
            <div>
              <span className="check">✓</span> All credit types can apply
            </div>
            <div>
              <span className="check">✓</span> Funds in as little as 24 hours
              once approved*
            </div>
            <div>
              <span className="check">✓</span> Free to apply
            </div>
          </div>
          <div className="needs-block">
            <p className="needs-label">A little help for real-life moments</p>
            <div className="needs-grid">
              <span>↗ Rent &amp; utilities</span>
              <span>⌁ Vehicle repair</span>
              <span>＋ Medical bills</span>
              <span>⇄ Debt consolidation</span>
              <span>□ Moving costs</span>
            </div>
          </div>
          <div className="hero-footnote">
            *Funding timing depends on approval, lender, bank and other factors.
            Not all applicants will qualify.
          </div>
        </div>
        <div className="form-column">
          <div className="form-card">
            {submitted ? (
              <div className="success-state">
                <div className="success-icon">✓</div>
                <h2>Thanks for your request.</h2>
                <p>
                  Your information has been submitted. If we need anything else,
                  we’ll contact you using the details you provided.
                </p>
                <p className="small-muted">
                  Submitting a request does not guarantee approval or funding.
                </p>
              </div>
            ) : (
              <>
                <div className="form-card-top">
                  <div>
                    <span className="form-kicker">GET STARTED</span>
                    <h2>Let’s find your next step.</h2>
                    <p>It’s quick, simple and free to apply.</p>
                  </div>
                  <div className="time-pill">◷ 2 min</div>
                </div>
                <div className="progress-meta">
                  <span>STEP {step} OF 3</span>
                  <span>{steps[step - 1]}</span>
                </div>
                <div className="progress-track">
                  <span style={{ width: `${(step / 3) * 100}%` }} />
                </div>
                <form onSubmit={handleSubmit(submit)} noValidate>
                  {step === 1 && (
                    <div className="step-content">
                      <h3>What do you need the money for?</h3>
                      <p className="step-hint">
                        Choose the option that best describes your situation.
                      </p>
                      <div className="purpose-grid">
                        {purposes.map((item) => (
                          <button
                            type="button"
                            key={item.value}
                            className={`purpose-option ${purpose === item.value ? "selected" : ""}`}
                            onClick={() =>
                              setValue("loan_purpose", item.value, {
                                shouldValidate: true,
                              })
                            }
                            aria-pressed={purpose === item.value}
                          >
                            <span className="purpose-icon">{item.icon}</span>
                            <span>{item.label}</span>
                            <span className="radio-dot" />
                          </button>
                        ))}
                      </div>
                      {fieldError("loan_purpose") && (
                        <p className="field-error">
                          {fieldError("loan_purpose")}
                        </p>
                      )}
                      <button
                        type="button"
                        className="primary-button"
                        onClick={next}
                      >
                        Continue <span>→</span>
                      </button>
                    </div>
                  )}
                  {step === 2 && (
                    <div className="step-content">
                      <h3>Tell us a little about yourself.</h3>
                      <p className="step-hint">
                        This helps us understand your current situation.
                      </p>
                      <label className="field-label">
                        Do you rent or own your home?
                      </label>
                      <div className="choice-row">
                        <label
                          className={`choice ${watch("housing_status") === "rent" ? "active" : ""}`}
                        >
                          <input
                            type="radio"
                            value="rent"
                            {...register("housing_status")}
                          />{" "}
                          Rent
                        </label>
                        <label
                          className={`choice ${watch("housing_status") === "own" ? "active" : ""}`}
                        >
                          <input
                            type="radio"
                            value="own"
                            {...register("housing_status")}
                          />{" "}
                          Own
                        </label>
                      </div>
                      {fieldError("housing_status") && (
                        <p className="field-error">
                          {fieldError("housing_status")}
                        </p>
                      )}
                      <label className="field-label" htmlFor="employment_type">
                        Employment type
                      </label>
                      <select
                        id="employment_type"
                        className="form-control"
                        {...register("employment_type")}
                      >
                        <option value="">Select employment type</option>
                        <option value="full_time">Full-time</option>
                        <option value="part_time">Part-time</option>
                        <option value="self_employed">Self-employed</option>
                        <option value="retired">Retired</option>
                        <option value="benefits_disability">
                          Benefits or disability income
                        </option>
                        <option value="not_employed">
                          Not currently employed
                        </option>
                      </select>
                      {fieldError("employment_type") && (
                        <p className="field-error">
                          {fieldError("employment_type")}
                        </p>
                      )}
                      <label className="field-label" htmlFor="monthly_income">
                        Monthly income <span>(before taxes)</span>
                      </label>
                      <div className="input-prefix">
                        <span>$</span>
                        <input
                          id="monthly_income"
                          className="form-control"
                          inputMode="numeric"
                          placeholder="0"
                          {...register("monthly_income")}
                        />
                      </div>
                      {fieldError("monthly_income") && (
                        <p className="field-error">
                          {fieldError("monthly_income")}
                        </p>
                      )}
                      <label className="field-label" htmlFor="dob">
                        Date of birth
                      </label>
                      <input
                        id="dob"
                        type="date"
                        className="form-control"
                        max={new Date(
                          new Date().setFullYear(new Date().getFullYear() - 18),
                        )
                          .toISOString()
                          .slice(0, 10)}
                        {...register("dob")}
                      />
                      {fieldError("dob") && (
                        <p className="field-error">{fieldError("dob")}</p>
                      )}
                      <div className="button-row">
                        <button
                          type="button"
                          className="back-button"
                          onClick={() => setStep(1)}
                        >
                          ← Back
                        </button>
                        <button
                          type="button"
                          className="primary-button"
                          onClick={next}
                        >
                          Continue <span>→</span>
                        </button>
                      </div>
                    </div>
                  )}
                  {step === 3 && (
                    <div className="step-content">
                      <h3>Where can we reach you?</h3>
                      <p className="step-hint">
                        Enter your contact details to complete your request.
                      </p>
                      <div className="two-fields">
                        <div>
                          <label className="field-label" htmlFor="first_name">
                            First name
                          </label>
                          <input
                            id="first_name"
                            autoComplete="given-name"
                            className="form-control"
                            placeholder="First name"
                            {...register("first_name")}
                          />
                          {fieldError("first_name") && (
                            <p className="field-error">
                              {fieldError("first_name")}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="field-label" htmlFor="last_name">
                            Last name
                          </label>
                          <input
                            id="last_name"
                            autoComplete="family-name"
                            className="form-control"
                            placeholder="Last name"
                            {...register("last_name")}
                          />
                          {fieldError("last_name") && (
                            <p className="field-error">
                              {fieldError("last_name")}
                            </p>
                          )}
                        </div>
                      </div>
                      <label className="field-label" htmlFor="email">
                        Email address
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        className="form-control"
                        placeholder="you@example.com"
                        {...register("email")}
                      />
                      {fieldError("email") && (
                        <p className="field-error">{fieldError("email")}</p>
                      )}
                      <label className="field-label" htmlFor="phone">
                        Mobile phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel-national"
                        inputMode="tel"
                        maxLength={14}
                        className="form-control"
                        placeholder="(555) 123-4567"
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: {
                            value: /^\(\d{3}\) \d{3}-\d{4}$/,
                            message: "Enter a valid 10-digit US phone number",
                          },
                          onChange: (e) => {
                            e.target.value = formatUSPhone(e.target.value);
                          },
                        })}
                      />
                      {fieldError("phone") && (
                        <p className="field-error">{fieldError("phone")}</p>
                      )}
                      <label className="field-label" htmlFor="zip">
                        ZIP code
                      </label>
                      <input
                        id="zip"
                        inputMode="numeric"
                        autoComplete="postal-code"
                        maxLength={5}
                        className="form-control"
                        placeholder="5-digit ZIP code"
                        {...register("zip")}
                      />
                      {fieldError("zip") && (
                        <p className="field-error">{fieldError("zip")}</p>
                      )}
                      <div className="consent-area">
                        <label className="consent-item">
                          <input
                            type="checkbox"
                            {...register("terms_consent")}
                          />
                          <span>
                            <strong>Required agreement</strong>
                            <br />I agree to the{" "}
                            <Link target="_blank" href="/terms-of-use">
                              Terms of Use
                            </Link>{" "}
                            and{" "}
                            <Link target="_blank" href="/privacy-policy">
                              Privacy Policy
                            </Link>
                            , and authorize the use of my information and
                            contact by email.{" "}
                            {/* <em>
                              LEGAL REVIEW REQUIRED: replace this placeholder
                              with the exact approved consent text and ensure
                              links resolve to final policies.
                            </em> */}
                          </span>
                        </label>
                        {fieldError("terms_consent") && (
                          <p className="field-error">
                            {fieldError("terms_consent")}
                          </p>
                        )}
                        <label className="consent-item">
                          <input
                            type="checkbox"
                            {...register("calls_texts_consent")}
                          />
                          <span>
                            <strong>Optional calls and texts consent</strong>
                            <br />I provide express written consent to receive
                            autodialed or prerecorded calls and text messages.
                            Consent is not a condition of any purchase. Message
                            and data rates may apply. Reply STOP to opt out.{" "}
                            {/* <em>
                              LEGAL REVIEW REQUIRED: approve exact TCPA
                              language, sender identity and terms before launch.
                            </em> */}
                          </span>
                        </label>
                      </div>
                      <label className="honeypot" aria-hidden="true">
                        Leave this field empty
                        <input
                          tabIndex={-1}
                          autoComplete="off"
                          {...register("website")}
                        />
                      </label>
                      {submitError && (
                        <div className="submit-error" role="alert">
                          {submitError}
                        </div>
                      )}
                      <div className="button-row">
                        <button
                          type="button"
                          className="back-button"
                          onClick={() => setStep(2)}
                        >
                          ← Back
                        </button>
                        <button
                          type="submit"
                          className="primary-button"
                          disabled={submitting}
                        >
                          {submitting ? "Submitting…" : "Submit request"}{" "}
                          <span>→</span>
                        </button>
                      </div>
                      <p className="privacy-note">
                        Your information is protected in accordance with our
                        Privacy Policy. Never enter your Social Security number
                        or bank/card details.
                      </p>
                    </div>
                  )}
                </form>
              </>
            )}
          </div>
          <div className="card-security">
            <span>♢</span> Your information is transmitted securely
          </div>
        </div>
      </section>
      <section className="how-section">
        <div className="section-heading">
          <span className="section-eyebrow">SIMPLE BY DESIGN</span>
          <h2>Three steps. A clearer path forward.</h2>
          <p>Start with a few details. We’ll take it from there.</p>
        </div>
        <div className="steps-grid">
          <article>
            <div className="step-number">01</div>
            <h3>Tell us what you need</h3>
            <p>
              Choose a loan purpose and share a few details about your
              situation.
            </p>
          </article>
          <article>
            <div className="step-number">02</div>
            <h3>Complete your request</h3>
            <p>
              Provide your contact information so your request can be reviewed.
            </p>
          </article>
          <article>
            <div className="step-number">03</div>
            <h3>Review your options</h3>
            <p>
              If eligible options are available, review the details before
              making a decision.
            </p>
          </article>
        </div>
      </section>
      <section className="needs-section">
        <div className="section-heading">
          <span className="section-eyebrow">LIFE HAPPENS</span>
          <h2>For the expenses life brings.</h2>
          <p>
            When an unexpected cost shows up, knowing your options can help.
          </p>
        </div>
        <div className="pain-grid">
          <article>
            <span>⌂</span>
            <h3>Rent &amp; utilities</h3>
            <p>Help manage an important monthly expense.</p>
          </article>
          <article>
            <span>↗</span>
            <h3>Vehicle repair</h3>
            <p>Get back on the road when repairs can’t wait.</p>
          </article>
          <article>
            <span>＋</span>
            <h3>Medical bills</h3>
            <p>Plan for out-of-pocket healthcare costs.</p>
          </article>
          <article>
            <span>⇄</span>
            <h3>Debt consolidation</h3>
            <p>Explore whether combining balances makes sense.</p>
          </article>
          <article>
            <span>□</span>
            <h3>Moving costs</h3>
            <p>Navigate deposits, transport and other moving expenses.</p>
          </article>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <a className="brand footer-brand" href="#top">
              <span className="brand-mark">q</span> quickcash
            </a>
            <p className="footer-disclaimer">
              QuickCash is not a lender and does not make credit decisions.
              Submitting a request does not guarantee approval or funding. We do
              not provide loans directly.
            </p>
          </div>
          <div className="footer-contact">
            <strong>Company information</strong>
            <p>{COMPANY.legalName}</p>
            <p>{COMPANY.address}</p>
            <p>
              Support: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> ·{" "}
              <a href={`mailto:${COMPANY.supportEmail}`}>
                {COMPANY.supportEmail}
              </a>
            </p>
            <p>Hours: {COMPANY.supportHours}</p>
          </div>
        </div>
        <div className="legal-copy">
          <p>
            *Funds may be available as soon as 24 hours after approval,
            depending on the lender, bank, verification and other factors.
            Timing is not guaranteed.
          </p>
          <p>
            Representative APR example: LEGAL TEAM TO PROVIDE APPROVED APR
            EXAMPLE.
          </p>
          <p>
            Advertisement notice: This is an advertisement. QuickCash is not a
            lender. Legal company identity, advertiser relationships and
            compensation disclosures must be approved before publication.
          </p>
        </div>
        {/* <div className="footer-links">
          <a id="privacy" href="#privacy">
            Privacy Policy
          </a>
          <a id="terms" href="#terms">
            Terms of Use
          </a>
          <a href="#email-policy">Email Policy</a>
          <a href="#calling-policy">Calling &amp; Text Policy</a>
          <a href="#advertiser-disclosure">Advertiser Disclosure</a>
          <a href="#unsubscribe">Unsubscribe</a>
          <a href="#do-not-sell">Do Not Sell or Share</a>
          <a href="#contact">Contact &amp; Complaints</a>
        </div> */}
        <div className="footer-links">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-of-use">Terms of Use</Link>
          <Link href="/email-policy">Email Policy</Link>
          <Link href="/calling-text-policy">Calling &amp; Text Policy</Link>
          <Link href="/advertiser-disclosure">Advertiser Disclosure</Link>
          <Link href="/unsubscribe">Unsubscribe</Link>
          <Link href="/do-not-sell-or-share">Do Not Sell or Share</Link>
          <Link href="/contact-complaints">Contact &amp; Complaints</Link>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} QuickCash. All rights reserved.{" "}
          <span>For US residents only.</span>
        </div>
      </footer>
    </main>
  );
}
