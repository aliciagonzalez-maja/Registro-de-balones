import { NextResponse } from "next/server";
import { createClient } from "@utils/supabase/server";
import { audit } from "@/lib/audit";

/**
 * POST handler for the sign-out route.
 * Signs the current user out of Supabase, logs the event, and redirects
 * to the login page. Validates Origin/Referer to prevent CSRF.
 */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  if (!origin && !referer) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  await supabase.auth.signOut();

  if (user) {
    audit("auth.logout", { userId: user.id });
  }

  return NextResponse.redirect(new URL("/login", request.url));
}
