import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Next.js Edge Middleware — Supabase session refresh and route protection.
 *
 * 1. Silently refreshes the user's Supabase auth session via cookies on every matched request.
 * 2. Protects workspace routes (/dashboard, /studio, /projects/*) by redirecting unauthenticated users to /login.
 * 3. Redirects authenticated users away from /login and /register back to /dashboard.
 * 4. Preserves session cookies across all responses and redirects.
 */
export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // Phase 1: write cookies onto the outgoing request (for downstream
          // server code that reads cookies from the request object).
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );

          // Phase 2: propagate cookies to the response so the browser stores them.
          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANT: calling getUser() triggers the token refresh and verifies credentials.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname, search } = request.nextUrl;

  const isProtected =
    pathname === "/dashboard" ||
    pathname.startsWith("/dashboard/") ||
    pathname === "/studio" ||
    pathname.startsWith("/studio/") ||
    pathname === "/projects" ||
    pathname.startsWith("/projects/");

  const isAuthRoute = pathname === "/login" || pathname === "/register";

  // Unauthenticated user attempting to access protected route -> Redirect to /login
  if (!user && isProtected) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("next", `${pathname}${search}`);

    const redirectResponse = NextResponse.redirect(url);
    // Preserve any updated or refreshed auth cookies on the redirect response
    supabaseResponse.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value, cookie);
    });
    return redirectResponse;
  }

  // Authenticated user attempting to access /login or /register -> Redirect to /dashboard
  if (user && isAuthRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    url.search = "";

    const redirectResponse = NextResponse.redirect(url);
    // Preserve any updated or refreshed auth cookies on the redirect response
    supabaseResponse.cookies.getAll().forEach((cookie) => {
      redirectResponse.cookies.set(cookie.name, cookie.value, cookie);
    });
    return redirectResponse;
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     *   - _next/static  (Next.js build artifacts)
     *   - _next/image   (image optimisation service)
     *   - favicon.ico   (browser favicon request)
     *   - Files with an extension (e.g. .svg, .png, .jpg, .css, .js)
     *
     * This keeps the middleware focused on page and API routes only.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
  ],
};
