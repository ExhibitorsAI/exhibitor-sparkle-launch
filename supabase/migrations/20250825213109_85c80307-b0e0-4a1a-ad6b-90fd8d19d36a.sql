-- Fix security warnings from previous migration

-- 1. Add RLS policy for admin_users table (only admins can view admin list)
CREATE POLICY "Admin users can view admin list"
ON public.admin_users
FOR SELECT
TO authenticated
USING (public.is_admin_user());

-- 2. Fix the function search path security issue
CREATE OR REPLACE FUNCTION public.is_admin_user()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_users 
    WHERE email = (auth.jwt() ->> 'email')
  );
$$;