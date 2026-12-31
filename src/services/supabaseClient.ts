// Gene - Dec, 31, 2026: lazy browser Supabase client for /admin portal authentication and RLS queries
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let cachedClient: SupabaseClient | null = null

export function hasSupabaseBrowserConfig(): boolean {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  const url = (env?.VITE_SUPABASE_URL || '').trim()
  const anonKey = (env?.VITE_SUPABASE_ANON_KEY || '').trim()
  return Boolean(url && anonKey)
}

export function getSupabaseBrowserClient(): SupabaseClient | null {
  if (cachedClient) return cachedClient
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env
  const url = (env?.VITE_SUPABASE_URL || '').trim()
  const anonKey = (env?.VITE_SUPABASE_ANON_KEY || '').trim()
  if (!url || !anonKey) return null

  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: typeof window !== 'undefined',
      autoRefreshToken: typeof window !== 'undefined'
    }
  })
  return cachedClient
}
