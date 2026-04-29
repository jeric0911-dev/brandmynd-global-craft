import { z } from "zod";

// --- Shared rules (aligned with Edge Functions) ---

/** Required non-empty string after trim (no blanks/whitespace-only) */
export const requiredString = (fieldName: string, max = 100) =>
  z
    .string()
    .trim()
    .min(1, `${fieldName} is required`)
    .max(max, `${fieldName} must be ${max} characters or less`)
    .refine((s) => s.length > 0, `${fieldName} is required`);

/** Stricter email: local@domain.tld, no spaces, no consecutive dots, valid TLD length */
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required")
  .max(255, "Email must be 255 characters or less")
  .refine((val) => EMAIL_REGEX.test(val), "Enter a valid email address (e.g. name@company.com)");

/** Phone: optional; if provided, 8–15 digits only (allow +, spaces, dashes in input) */
export const phoneSchema = z
  .string()
  .trim()
  .max(20)
  .refine(
    (val) => !val || /^\d{8,15}$/.test(val.replace(/\D/g, "")),
    { message: "Phone must be 8–15 digits (numbers, +, spaces or dashes only)" }
  )
  .optional()
  .default("");

// --- Contact form schema (homepage widget + /contact page) ---

export const contactSchema = z.object({
  name: requiredString("Name"),
  email: emailSchema,
  company: requiredString("Company"),
  country: requiredString("Country"),
  city: requiredString("City"),
  phone: phoneSchema,
  message: requiredString("Message", 2000),
  file: z.any().optional(),
});

// --- Booking form schema (/book-capabilities-call) ---

export const bookingDetailsSchema = z.object({
  name: requiredString("Name"),
  email: emailSchema,
  company: requiredString("Company"),
  country: requiredString("Country"),
  city: requiredString("City"),
  phone: phoneSchema,
  message: z.string().trim().max(2000).optional().default(""),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type BookingDetailsFormData = z.infer<typeof bookingDetailsSchema>;
