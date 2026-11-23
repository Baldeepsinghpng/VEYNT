import { createBrowserClient } from "@supabase/ssr";

/**
 * Browser-side Supabase client.
 *
 * Use this inside Client Components ("use client") wherever you need to
 * interact with Supabase from the browser (e.g. reading auth state,
 * subscribing to Realtime, or running queries that do not require
 * server-side session context).
 *
 * Credentials are sourced from NEXT_PUBLIC_ env vars — safe for the browser.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
