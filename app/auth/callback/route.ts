import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Validates the redirect target to prevent open-redirect vulnerabilities.
 * Only internal relative paths starting with a single '/' are permitted.
 */
function sanitizeNextUrl(next: string | null): string {
  if (!next || typeof next !== "string") {
    return "/dashboard";
  }

  // Reject protocol-relative URLs (e.g. //attacker.com) and backslash tricks
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) {
    return "/dashboard";
  }

  try {
    const dummyOrigin = "http://localhost";
    const parsed = new URL(next, dummyOrigin);
    if (parsed.origin !== dummyOrigin || parsed.pathname !== next.split("?")[0]) {
      return "/dashboard";
    }
  } catch {
    return "/dashboard";
  }

  return next;
}

/**
 * Supabase Auth PKCE Callback Route Handler.
 *
 * Exchanges the temporary authorization code returned in email confirmation
 * or OAuth links for a persistent session stored in cookies.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = sanitizeNextUrl(searchParams.get("next"));

  if (code) {
    const supabase = createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      const forwardedHost = request.headers.get("x-forwarded-host");
      const isLocalEnv = process.env.NODE_ENV === "development";

      if (isLocalEnv) {
        return NextResponse.redirect(`${origin}${next}`);
      } else if (forwardedHost) {
        return NextResponse.redirect(`https://${forwardedHost}${next}`);
      } else {
        return NextResponse.redirect(`${origin}${next}`);
      }
    }
  }

  // Redirect to login with error indicator if code exchange fails or code is missing
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
