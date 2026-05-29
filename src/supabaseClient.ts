import { createClient } from '@supabase/supabase-js';

// Read from import.meta.env dynamically, with hardcoded fallback values for the active user environment to ensure flawless preview operation
const metaEnv = (import.meta as any).env || {};
const supabaseUrl = (metaEnv.VITE_SUPABASE_URL as string) || 'https://drtmvqdyzjzeigcgruyo.supabase.co';
const supabaseAnonKey = (metaEnv.VITE_SUPABASE_ANON_KEY as string) || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRydG12cWR5emp6ZWlnY2dydXlvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk4ODYyNjYsImV4cCI6MjA5NTQ2MjI2Nn0.LXd_ObhGT-DcM0XWXukn6NW8RiyZCKEwzWS66ToRv98';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials are missing. Falling back to offline client mode.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const isSupabaseConfigured = () => {
  return !!supabaseUrl && !!supabaseAnonKey;
};
