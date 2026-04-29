-- Create a table for capability call bookings
CREATE TABLE public.capability_call_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  phone TEXT,
  selected_date DATE NOT NULL,
  selected_time TEXT NOT NULL,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'pending'
);

-- Enable Row Level Security
ALTER TABLE public.capability_call_bookings ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert bookings
CREATE POLICY "Anyone can submit booking" 
ON public.capability_call_bookings 
FOR INSERT 
WITH CHECK (true);