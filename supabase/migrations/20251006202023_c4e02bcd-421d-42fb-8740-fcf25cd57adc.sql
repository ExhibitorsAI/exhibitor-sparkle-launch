-- Fix RLS policy for waitlist_submissions table
-- Drop the existing overly permissive SELECT policy that could expose customer data
DROP POLICY IF EXISTS "Admin users can view waitlist submissions" ON public.waitlist_submissions;

-- Create a more restrictive SELECT policy that explicitly requires admin authentication
CREATE POLICY "Admin users can view waitlist submissions"
ON public.waitlist_submissions
FOR SELECT
TO authenticated
USING (is_admin_user());

-- Ensure no other policies allow public access
-- The existing INSERT policy is fine as it allows public submissions
-- Update and delete policies are already restricted to admins

-- Add comment for documentation
COMMENT ON POLICY "Admin users can view waitlist submissions" ON public.waitlist_submissions 
IS 'Only authenticated admin users can view waitlist submissions to protect customer contact information';