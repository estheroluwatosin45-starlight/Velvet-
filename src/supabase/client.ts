/// <reference types="vite/client" />
import { createClient } from "@supabase/supabase-js";

const envUrl = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SUPABASE_URL : undefined;
const envKey = typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SUPABASE_ANON_KEY : undefined;

const localUrl = typeof localStorage !== 'undefined' ? localStorage.getItem("VITE_SUPABASE_URL") : null;
const localKey = typeof localStorage !== 'undefined' ? localStorage.getItem("VITE_SUPABASE_ANON_KEY") : null;

const supabaseUrl = envUrl || localUrl;
const supabaseAnonKey = envKey || localKey;

export const supabase = createClient(
  supabaseUrl || "https://placeholder-project.supabase.co",
  supabaseAnonKey || "placeholder-anon-key"
);
