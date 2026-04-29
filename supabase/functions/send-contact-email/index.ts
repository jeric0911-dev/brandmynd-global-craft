// @ts-nocheck — Supabase Edge Functions run in Deno; URL imports and Deno globals are valid at runtime.
/// <reference path="../deno.d.ts" />
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@2.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

// Lazy init so OPTIONS (preflight) never runs Resend – avoids cold-start crash if RESEND_API_KEY is missing
function getResend() {
  return new Resend(Deno.env.get("RESEND_API_KEY"));
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Max-Age": "86400",
};

// HTML escape helper to prevent XSS in emails
function escapeHtml(str: string | undefined | null): string {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

// Convert newlines to <br> safely (after escaping)
function formatMessage(str: string | undefined | null): string {
  if (!str) return "";
  return escapeHtml(str).replace(/\n/g, "<br>");
}

interface ContactRequest {
  name: string;
  email: string;
  company: string;
  country: string;
  city: string;
  phone?: string;
  message: string;
  fileName?: string;
  // Honeypot field - should be empty for legitimate submissions
  website?: string;
  // Timestamp for rate limiting check
  submittedAt?: number;
}

// Required field: must be non-empty string after trim (reject blanks/whitespace-only)
function isRequired(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

// Stricter email: local@domain.tld, no consecutive dots, valid TLD
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/;

function isValidEmail(value: string): boolean {
  return value.length <= 255 && EMAIL_REGEX.test(value);
}

// Phone: digits only (allow +, spaces, dashes); 8–15 digits after stripping
function isValidPhone(value: string | undefined | null): boolean {
  if (!value || !value.trim()) return true; // optional field
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

function normalizePhone(value: string | undefined | null): string | null {
  if (!value || !value.trim()) return null;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? value.trim().slice(0, 20) : null;
}

const handler = async (req: Request): Promise<Response> => {
  // CORS preflight – must match Supabase docs exactly for browser invoke
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { name, email, company, country, city, phone, message, fileName, website, submittedAt }: ContactRequest = await req.json();

    console.log("Received contact form submission:", { email: email?.substring(0, 3) + "***" });

    // Validate required fields (non-empty after trim; reject blanks/whitespace-only)
    if (!isRequired(name)) {
      return new Response(JSON.stringify({ error: "Name is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (!isRequired(email)) {
      return new Response(JSON.stringify({ error: "Email is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (!isRequired(company)) {
      return new Response(JSON.stringify({ error: "Company is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (!isRequired(country)) {
      return new Response(JSON.stringify({ error: "Country is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (!isRequired(city)) {
      return new Response(JSON.stringify({ error: "City is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (!isRequired(message)) {
      return new Response(JSON.stringify({ error: "Message is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    // Server-side input validation and sanitization
    const trimmedName = (name as string).trim().slice(0, 100);
    const trimmedEmail = (email as string).trim().slice(0, 255).toLowerCase();
    const trimmedCompany = (company as string).trim().slice(0, 100);
    const trimmedCountry = (country as string).trim().slice(0, 100);
    const trimmedCity = (city as string).trim().slice(0, 100);
    const trimmedMessage = (message as string).trim().slice(0, 2000);
    const trimmedFileName = fileName && typeof fileName === "string" ? fileName.trim().slice(0, 255) : null;

    // Email format validation (stricter)
    if (!isValidEmail(trimmedEmail)) {
      console.error("Invalid email format");
      return new Response(
        JSON.stringify({ error: "Enter a valid email address (e.g. name@company.com)" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Phone validation: digits only (8–15), optional field
    if (!isValidPhone(phone)) {
      console.error("Invalid phone number");
      return new Response(
        JSON.stringify({ error: "Invalid phone number. Use 8–15 digits, with optional +, spaces, or dashes." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }
    const trimmedPhone = normalizePhone(phone) ?? null;

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Store submission in database (only include defined values for optional columns)
    const insertPayload: Record<string, string | null> = {
      name: trimmedName,
      email: trimmedEmail,
      company: trimmedCompany,
      country: trimmedCountry,
      city: trimmedCity,
      message: trimmedMessage,
      phone: trimmedPhone ?? null,
      file_name: trimmedFileName ?? null,
    };

    const { error: dbError } = await supabase
      .from("contact_submissions")
      .insert(insertPayload);

    if (dbError) {
      console.error("Database error:", dbError);
      const message = dbError.message || "Failed to save submission";
      return new Response(
        JSON.stringify({
          error: "Failed to save submission",
          details: message,
          code: dbError.code,
        }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("Submission saved to database");

    // After storing: skip sending emails if honeypot or timing suggests bot (data is already saved)
    const honeypotTriggered = website && String(website).trim() !== "";
    const timingTriggered = typeof submittedAt === "number" && (Date.now() - submittedAt) < 3000;
    if (honeypotTriggered) console.log("Honeypot triggered - skipping emails");
    if (timingTriggered) console.log("Submission too fast - skipping emails");
    if (honeypotTriggered || timingTriggered) {
      return new Response(
        JSON.stringify({ success: true, message: "Contact form submitted successfully" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Escape all user input before embedding in HTML
    const safeName = escapeHtml(trimmedName);
    const safeEmail = escapeHtml(trimmedEmail);
    const safeCompany = escapeHtml(trimmedCompany);
    const safeCountry = escapeHtml(trimmedCountry);
    const safeCity = escapeHtml(trimmedCity);
    const safePhone = escapeHtml(trimmedPhone ?? "");
    const safeMessage = formatMessage(trimmedMessage);
    const safeFileName = escapeHtml(trimmedFileName);

    // Resend requires an API key (set in Supabase: Edge Function secrets → RESEND_API_KEY)
    if (!Deno.env.get("RESEND_API_KEY")?.trim()) {
      console.error("RESEND_API_KEY is not set in Edge Function secrets");
      return new Response(
        JSON.stringify({
          error: "Email service not configured. Set RESEND_API_KEY in Supabase Dashboard → Project Settings → Edge Functions → Secrets.",
        }),
        { status: 503, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Production: from verified domain hello@brandmynd.com, notifications to Mohammad.eljundi@brandmynd.com
    const resend = getResend();
    const notificationEmail = await resend.emails.send({
      from: "BrandMynd <hello@brandmynd.com>",
      to: ["Mohammad.eljundi@brandmynd.com"],
      subject: `New Contact Form Submission from ${safeName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Country:</strong> ${safeCountry}</p>
        <p><strong>City:</strong> ${safeCity}</p>
        <p><strong>Phone:</strong> ${safePhone || "Not provided"}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
        ${safeFileName ? `<p><strong>Attachment:</strong> ${safeFileName}</p>` : ""}
      `,
    });

    if (notificationEmail.error) {
      const resendMessage = typeof notificationEmail.error === "object" && notificationEmail.error !== null && "message" in notificationEmail.error
        ? String((notificationEmail.error as { message?: unknown }).message)
        : String(notificationEmail.error);
      console.error("Failed to send notification email:", notificationEmail.error);
      return new Response(
        JSON.stringify({
          error: "Failed to send notification. Please try again.",
          details: resendMessage || undefined,
        }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Confirmation email to the visitor (from hello@brandmynd.com)
    const confirmationEmail = await resend.emails.send({
      from: "BrandMynd <hello@brandmynd.com>",
      to: [trimmedEmail],
      subject: "Thank you for contacting BrandMynd",
      html: `
        <h1>Thank you for reaching out, ${safeName}!</h1>
        <p>We have received your message and our team will review it shortly.</p>
        <p>You can expect to hear back from us within 24 hours.</p>
        <br>
        <p>Here's a copy of your message:</p>
        <blockquote style="border-left: 3px solid #ccc; padding-left: 16px; margin-left: 0; color: #555;">
          ${safeMessage}
        </blockquote>
        <br>
        <p>Best regards,<br>The BrandMynd Team</p>
        <p><a href="https://brandmynd.com">brandmynd.com</a></p>
      `,
    });

    if (confirmationEmail.error) {
      const resendMessage = typeof confirmationEmail.error === "object" && confirmationEmail.error !== null && "message" in confirmationEmail.error
        ? String((confirmationEmail.error as { message?: unknown }).message)
        : String(confirmationEmail.error);
      console.error("Failed to send confirmation email:", confirmationEmail.error);
      return new Response(
        JSON.stringify({
          error: "Failed to send confirmation email. Your submission was saved.",
          details: resendMessage || undefined,
        }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Contact form submitted successfully" }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
