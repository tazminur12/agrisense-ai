-- Allow custom roles on profiles (role management create).
ALTER TABLE public.profiles DROP CONSTRAINT IF EXISTS profiles_role_check;
