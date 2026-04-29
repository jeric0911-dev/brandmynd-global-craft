-- First, drop any existing SELECT policies on contact_submissions that might allow public access
DROP POLICY IF EXISTS "Anyone can read contact submissions" ON public.contact_submissions;
DROP POLICY IF EXISTS "Public can read contact submissions" ON public.contact_submissions;

-- Create explicit policy denying SELECT access (no one can read without being admin)
-- Since there's no admin role system set up yet, we'll deny all SELECT access
-- The data should only be accessed via backend/admin dashboard
CREATE POLICY "No public read access to contact submissions" 
ON public.contact_submissions 
FOR SELECT 
USING (false);

-- Also secure the capability_call_bookings table the same way
DROP POLICY IF EXISTS "Anyone can read bookings" ON public.capability_call_bookings;
DROP POLICY IF EXISTS "Public can read bookings" ON public.capability_call_bookings;

CREATE POLICY "No public read access to bookings" 
ON public.capability_call_bookings 
FOR SELECT 
USING (false);