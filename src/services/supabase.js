import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
export const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY;

// Vite embeds VITE_ values in the browser bundle. Only a public anon key belongs here.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const supabase = createClient(
  supabaseUrl || "https://example.supabase.co",
  supabaseAnonKey || "configuration-required",
);

export default supabase;
