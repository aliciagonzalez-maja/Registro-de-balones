import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@utils/supabase/middleware";
import { safeRedirect } from "@/lib/redirect";
import { checkLoginRateLimit } from "@/lib/login-rate-limit";
import { audit } from "@/lib/audit";

export async function middleware(request: NextRequest) {
  const { supabase, supabaseResponse } = createClient(request);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthPage = request.nextUrl.pathname === "/login";
  const isCallbackPage = request.nextUrl.pathname.startsWith("/auth/callback");

  if (!user && !isAuthPage && !isCallbackPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    const redirectParam = safeRedirect(request.nextUrl.pathname + request.nextUrl.search);
    url.search = `?redirect=${encodeURIComponent(redirectParam)}`;
    return NextResponse.redirect(url);
  }

  if (user && isAuthPage) {
    const redirectParam = request.nextUrl.searchParams.get("redirect") || "/";
    const url = new URL(safeRedirect(redirectParam), request.url);
    return NextResponse.redirect(url);
  }

  if (!user && isAuthPage) {
    const ip = request.headers.get("cf-connecting-ip")
      || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
      || request.headers.get("x-real-ip")
      || "unknown";

    const { allowed } = checkLoginRateLimit(ip);
    if (!allowed) {
      audit("rate_limit.hit", { type: "login", ip });
      return new NextResponse("Too many login attempts. Please wait a moment.", { status: 429 });
    }
  }

  if (user && !user.email_confirmed_at) {
    audit("auth.login_failed", { reason: "email-not-confirmed", userId: user.id });
    await supabase.auth.signOut();
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "?error=email-not-confirmed";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
};
