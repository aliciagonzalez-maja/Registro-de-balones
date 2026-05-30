import { NextResponse } from "next/server";
import { createClient } from "@utils/supabase/server";
import { audit } from "@/lib/audit";

/**
 * POST handler for the sign-out route.
 * Signs the current user out of Supabase, logs the event, and redirects
 * to the login page.
 */
export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  await supabase.auth.signOut();

  if (user) {
    audit("auth.logout", { userId: user.id, email: user.email });
  }

  return NextResponse.redirect(new URL("/login", request.url));
}
