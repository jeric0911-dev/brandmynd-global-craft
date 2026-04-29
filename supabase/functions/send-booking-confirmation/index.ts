// @ts-nocheck — Supabase Edge Functions run in Deno; URL imports and Deno globals are valid at runtime.
/// <reference path="../deno.d.ts" />
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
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

async function sendEmail(apiKey: string, from: string, to: string[], subject: string, html: string): Promise<{ id?: string; message?: string }> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ from, to, subject, html }),
  });
  const data = await response.json();
  if (!response.ok || !data.id) {
    throw new Error(data.message || "Failed to send email");
  }
  return data;
}

interface BookingRequest {
  name: string;
  email: string;
  company: string;
  country: string;
  city: string;
  phone?: string;
  selectedDate: string;
  selectedTime: string;
  message?: string;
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
    const { name, email, company, country, city, phone, selectedDate, selectedTime, message, website, submittedAt }: BookingRequest = await req.json();

    console.log("Received booking request:", { email: email?.substring(0, 3) + "***", selectedDate, selectedTime });

    // Honeypot check - if website field is filled, it's likely a bot
    if (website && website.trim() !== "") {
      console.log("Honeypot triggered - rejecting submission");
      // Return success to not alert the bot
      return new Response(
        JSON.stringify({ success: true, message: "Booking confirmed and emails sent" }),
        { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Basic timing check - submissions faster than 3 seconds are likely bots
    if (submittedAt) {
      const timeDiff = Date.now() - submittedAt;
      if (timeDiff < 3000) {
        console.log("Submission too fast - likely bot");
        return new Response(
          JSON.stringify({ success: true, message: "Booking confirmed and emails sent" }),
          { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
      }
    }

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
    if (!isRequired(selectedDate)) {
      return new Response(JSON.stringify({ error: "Date is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }
    if (!isRequired(selectedTime)) {
      return new Response(JSON.stringify({ error: "Time is required" }), { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } });
    }

    // Server-side input validation and sanitization
    const trimmedName = (name as string).trim().slice(0, 100);
    const trimmedEmail = (email as string).trim().slice(0, 255).toLowerCase();
    const trimmedCompany = (company as string).trim().slice(0, 100);
    const trimmedCountry = (country as string).trim().slice(0, 100);
    const trimmedCity = (city as string).trim().slice(0, 100);
    const trimmedMessage = message && typeof message === "string" ? message.trim().slice(0, 2000) : null;
    const trimmedDate = (selectedDate as string).trim().slice(0, 10);
    const trimmedTime = (selectedTime as string).trim().slice(0, 20);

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
    const trimmedPhone = normalizePhone(phone);

    // Date format validation (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(trimmedDate)) {
      console.error("Invalid date format");
      return new Response(
        JSON.stringify({ error: "Invalid date format" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Store the booking in the database (only include defined values for optional columns)
    const insertPayload: Record<string, string | null> = {
      name: trimmedName,
      email: trimmedEmail,
      company: trimmedCompany,
      country: trimmedCountry,
      city: trimmedCity,
      selected_date: trimmedDate,
      selected_time: trimmedTime,
      status: "confirmed",
      phone: trimmedPhone ?? null,
      message: trimmedMessage ?? null,
    };

    const { data: bookingData, error: dbError } = await supabase
      .from("capability_call_bookings")
      .insert(insertPayload)
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      const message = dbError.message || "Failed to save booking";
      return new Response(
        JSON.stringify({
          error: "Failed to save booking",
          details: message,
          code: dbError.code,
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    console.log("Booking saved to database");

    // Format the date for emails
    const formattedDate = new Date(trimmedDate).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Escape all user input before embedding in HTML
    const safeName = escapeHtml(trimmedName);
    const safeEmail = escapeHtml(trimmedEmail);
    const safeCompany = escapeHtml(trimmedCompany);
    const safeCountry = escapeHtml(trimmedCountry);
    const safeCity = escapeHtml(trimmedCity);
    const safePhone = escapeHtml(trimmedPhone ?? "");
    const safeMessage = escapeHtml(trimmedMessage ?? "");
    const safeTime = escapeHtml(trimmedTime);
    const safeFormattedDate = escapeHtml(formattedDate);

    const resendApiKey = Deno.env.get("RESEND_API_KEY")!;

    // Production: from verified domain hello@brandmynd.com, notifications to Mohammad.eljundi@brandmynd.com
    try {
      await sendEmail(
        resendApiKey,
        "BrandMynd <hello@brandmynd.com>",
        ["Mohammad.eljundi@brandmynd.com"],
        `New Capabilities Call Booking from ${safeName}`,
        `
        <h1>New Capabilities Call Booking</h1>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Company:</strong> ${safeCompany}</p>
        <p><strong>Country:</strong> ${safeCountry}</p>
        <p><strong>City:</strong> ${safeCity}</p>
        <p><strong>Phone:</strong> ${safePhone || "Not provided"}</p>
        <p><strong>Date:</strong> ${safeFormattedDate}</p>
        <p><strong>Time:</strong> ${safeTime}</p>
        ${safeMessage ? `<p><strong>Message:</strong> ${safeMessage}</p>` : ""}
        <hr />
        <p><em>This booking was submitted through the BrandMynd website.</em></p>
      `
      );
    } catch (emailErr: unknown) {
      console.error("Failed to send notification email:", emailErr);
      return new Response(
        JSON.stringify({ error: "Failed to send notification. Please try again." }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Confirmation email to the visitor (from hello@brandmynd.com)
    try {
      await sendEmail(
        resendApiKey,
        "BrandMynd <hello@brandmynd.com>",
        [trimmedEmail],
        "Your Capabilities Call is Confirmed - BrandMynd",
        `
        <h1>Your Capabilities Call is Confirmed!</h1>
        <p>Dear ${safeName},</p>
        <p>Thank you for booking a Capabilities Call with BrandMynd. We're excited to connect with you!</p>
        
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2 style="margin-top: 0;">Booking Details</h2>
          <p><strong>Date:</strong> ${safeFormattedDate}</p>
          <p><strong>Time:</strong> ${safeTime}</p>
          <p><strong>Company:</strong> ${safeCompany}</p>
        </div>
        
        <p>One of our team members will reach out to you shortly with the meeting link and any additional details.</p>
        
        <p>If you need to reschedule or have any questions, please don't hesitate to contact us at hello@brandmynd.com.</p>
        
        <p>We look forward to speaking with you!</p>
        
        <p>Best regards,<br>The BrandMynd Team</p>
      `
      );
    } catch (emailErr: unknown) {
      console.error("Failed to send confirmation email:", emailErr);
      return new Response(
        JSON.stringify({ error: "Failed to send confirmation email. Your booking was saved." }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Booking confirmed and emails sent",
        bookingId: bookingData.id 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in booking confirmation function:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred processing your request" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
