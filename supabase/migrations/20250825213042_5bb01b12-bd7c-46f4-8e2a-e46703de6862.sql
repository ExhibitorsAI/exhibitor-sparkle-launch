-- Add RLS policies to secure waitlist submissions
-- Only allow SELECT access to authenticated admin users

-- First, we'll create a basic admin system using a simple approach
-- Create an admin_users table to store admin email addresses
CREATE TABLE IF NOT EXISTS public.admin_users (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email text NOT NULL UNIQUE,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

-- Enable RLS on admin_users table
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

-- Create a security definer function to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin_user()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE email = (auth.jwt() ->> 'email')
  );
$$;

-- Add SELECT policy for waitlist_submissions - only admin users can view
CREATE POLICY "Admin users can view waitlist submissions"
ON public.waitlist_submissions
FOR SELECT
TO authenticated
USING (public.is_admin_user());

-- Add UPDATE and DELETE policies for admins (for future admin functionality)
CREATE POLICY "Admin users can update waitlist submissions"
ON public.waitlist_submissions
FOR UPDATE
TO authenticated
USING (public.is_admin_user())
WITH CHECK (public.is_admin_user());

CREATE POLICY "Admin users can delete waitlist submissions"
ON public.waitlist_submissions
FOR DELETE
TO authenticated
USING (public.is_admin_user());

-- Insert a default admin email (you should change this to your actual admin email)
INSERT INTO public.admin_users (email) 
VALUES ('admin@exhibitors.ai')
ON CONFLICT (email) DO NOTHING;