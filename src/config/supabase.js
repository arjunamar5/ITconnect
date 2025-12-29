import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const hasSupabaseConfig = Boolean(supabaseUrl && supabaseAnonKey)

const resolvedUrl = hasSupabaseConfig ? supabaseUrl : 'https://demo.supabase.co'
const resolvedKey = hasSupabaseConfig ? supabaseAnonKey : 'public-anon-key'

if (!hasSupabaseConfig) {
  console.warn(
    'Supabase env vars missing. Using placeholder client; set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env for real data.'
  )
}

export const supabase = createClient(resolvedUrl, resolvedKey)

