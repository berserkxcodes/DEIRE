-- Run this script in your Supabase SQL Editor to schema the reports table.
CREATE TABLE public.reports (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    type TEXT NOT NULL,
    platform TEXT NOT NULL,
    url TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT DEFAULT 'pending' NOT NULL,
    priority TEXT DEFAULT 'high' NOT NULL,
    anonymous BOOLEAN DEFAULT true NOT NULL,
    contact_email TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Turn on Row Level Security and allow inserts from anon clients
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous insert on reports" 
ON public.reports FOR INSERT 
TO public 
WITH CHECK (true);

-- Allow reading all reports for demo admin dashboard purposes (in production, lock this down!)
CREATE POLICY "Allow all to read reports" 
ON public.reports FOR SELECT 
TO public 
USING (true);

-- Allow updates for demo admin dashboard
CREATE POLICY "Allow all to update reports" 
ON public.reports FOR UPDATE 
TO public 
USING (true);
