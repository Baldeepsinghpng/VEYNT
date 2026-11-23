import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server-side Supabase client.
 *
 * Use this inside Server Components, Server Actions, and API Route Handlers
 * where you need to access Supabase with the user's session context.
 *
 * The client reads and writes auth cookies via Next.js `next/headers`, which
 * keeps all session tokens strictly server-side — credentials are never
 * exposed to the browser through this helper.
 *
 * Note: `cookies()` from next/headers is async in Next.js 15+. This helper
 * targets Next.js 14 where it is synchronous — no await needed.
 */
export function createClient() {
  const cookieStore = cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // setAll is called from Server Components which cannot set cookies.
            // This is safe to ignore — the middleware handles cookie persistence.
          }
        },
      },
    }
  );
}
