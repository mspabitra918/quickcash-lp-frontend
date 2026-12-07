import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";

const today = new Date();
const eighteenYearsAgo = new Date(
  today.getFullYear() - 18,
  today.getMonth(),
  today.getDate(),
);

export const leadSchema = z.object({
  loan_purpose: z
    .string()
    .pipe(
      z.enum(
        [
          "rent_utilities",
          "vehicle_repair",
          "medical_bills",
          "debt_consolidation",
          "moving",
          "other",
        ],
        { error: "Choose what you need the money for." },
      ),
    ),
  housing_status: z
    .string()
    .pipe(z.enum(["rent", "own"], { error: "Choose rent or own." })),
  employment_type: z
    .string()
    .pipe(
      z.enum(
        [
          "full_time",
          "part_time",
          "self_employed",
          "retired",
          "benefits_disability",
          "not_employed",
        ],
        { error: "Choose your employment type." },
      ),
    ),
  monthly_income: z
    .string()
    .regex(
      /^(0|[1-9]\d{0,6})$/,
      "Enter a whole-dollar amount from $0 to $1,000,000.",
    ),
  dob: z.string().refine((v) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
    const d = new Date(`${v}T00:00:00`);
    return (
      !Number.isNaN(d.getTime()) &&
      d <= eighteenYearsAgo &&
      d.getFullYear() >= 1900
    );
  }, "You must be at least 18 years old to continue."),
  first_name: z.string().trim().min(1, "Enter your first name.").max(80),
  last_name: z.string().trim().min(1, "Enter your last name.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  phone: z.string().refine((v) => {
    const digits = v.replace(/\D/g, "");
    return (
      digits.length === 10 &&
      !["0", "1"].includes(digits[0]) &&
      isValidPhoneNumber(v, "US")
    );
  }, "Enter a valid 10-digit US phone number."),
  zip: z.string().regex(/^\d{5}$/, "Enter a 5-digit ZIP code."),
  terms_consent: z.boolean().pipe(
    z.literal(true, {
      error: "You must agree to the Terms of Use and Privacy Policy to submit.",
    }),
  ),
  calls_texts_consent: z.boolean(),
  website: z.string().max(0, "Invalid submission."),
});
