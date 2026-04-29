-- Create form tables with full schema (name, company, country, city, email, phone, message).
-- If you already ran older migrations, this drops and recreates the tables (any existing data will be lost).
--
-- Required for form submissions to be stored:
-- 1. Run this migration in your Supabase project (Dashboard → SQL Editor, or: supabase db push).
-- 2. Deploy Edge Functions send-contact-email and send-booking-confirmation to the same project.
-- 3. In Supabase Dashboard → Project Settings → Edge Functions, ensure no extra env is required;
--    SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are auto-injected. Set RESEND_API_KEY for email.

-- Drop existing tables if they exist (so this migration works on fresh DB or after old migrations)
DROP TABLE IF EXISTS public.capability_call_bookings;
DROP TABLE IF EXISTS public.contact_submissions;

-- Contact form submissions (homepage widget + /contact page)
CREATE TABLE public.contact_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  file_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone can submit (public forms)
CREATE POLICY "Anyone can submit contact form"
ON public.contact_submissions
FOR INSERT
WITH CHECK (true);

-- No public read (only backend/admin)
CREATE POLICY "No public read access to contact submissions"
ON public.contact_submissions
FOR SELECT
USING (false);

-- Capability call bookings (/book-capabilities-call)
-- Unique on (selected_date, selected_time) prevents double-booking
CREATE TABLE public.capability_call_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  phone TEXT,
  selected_date DATE NOT NULL,
  selected_time TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  UNIQUE (selected_date, selected_time)
);

-- Enable Row Level Security
ALTER TABLE public.capability_call_bookings ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a booking
CREATE POLICY "Anyone can submit booking"
ON public.capability_call_bookings
FOR INSERT
WITH CHECK (true);

-- No public read (only backend/admin)
CREATE POLICY "No public read access to bookings"
ON public.capability_call_bookings
FOR SELECT
USING (false);
