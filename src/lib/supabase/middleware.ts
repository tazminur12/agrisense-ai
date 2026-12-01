import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/** Keep literal here so the Next.js proxy never imports Node-only session helpers. */
const SESSION_COOKIE = "agrisense_session";

function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL?.trim());
}

const AUTH_ROUTES = ["/login", "/register", "/forgot-password", "/reset-password"];

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/farms",
  "/disease-detection",
  "/weather",
  "/crop-planning",
  "/crop-calendar",
  "/marketplace/manage",
  "/delivery-payment",
  "/ai-assistant",
  "/notifications",
  "/settings",
  "/profile",
  "/onboarding",
  "/admin",
  "/officer",
  "/org",
];

function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

function isProtectedRoute(pathname: string) {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

function redirectToLogin(request: NextRequest, pathname: string) {
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

function redirectToDashboard(request: NextRequest) {
  const dashboardUrl = request.nextUrl.clone();
  dashboardUrl.pathname = "/dashboard";
  dashboardUrl.search = "";
  return NextResponse.redirect(dashboardUrl);
}

async function updateSupabaseSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !key) {
    return { response: supabaseResponse, userId: null as string | null };
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return { response: supabaseResponse, userId: user?.id ?? null };
}

export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  const usingSupabase = Boolean(supabaseUrl && supabaseKey);

  // Prisma-only mode: cookie session + DATABASE_URL
  if (!usingSupabase) {
    const response = NextResponse.next({ request });

    if (!hasDatabaseUrl()) {
      return response;
    }

    // Cookie presence only (signature validated in API routes / requireAuthUserId)
    const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

    if (!hasSession && isProtectedRoute(pathname)) {
      return redirectToLogin(request, pathname);
    }

    if (hasSession && isAuthRoute(pathname)) {
      return redirectToDashboard(request);
    }

    return response;
  }

  const { response, userId } = await updateSupabaseSession(request);

  if (!userId && isProtectedRoute(pathname)) {
    return redirectToLogin(request, pathname);
  }

  if (userId && isAuthRoute(pathname)) {
    return redirectToDashboard(request);
  }

  return response;
}
