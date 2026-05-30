import { NextResponse } from "next/server";
import { createClient } from "@utils/supabase/server";
import { safeRedirect } from "@/lib/redirect";
import { audit } from "@/lib/audit";
import { cookies } from "next/headers";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirectTo = safeRedirect(searchParams.get("redirect") || "/");

  if (!code) {
    audit("auth.login_failed", { reason: "no-code" });
    return NextResponse.redirect(`${origin}/login?error=no-code`);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.exchangeCodeForSession(code);

  if (error || !data.user?.email) {
    audit("auth.login_failed", {
      reason: error?.message ?? "no-email",
      userId: data.user?.id,
    });
    return NextResponse.redirect(`${origin}/login?error=auth-failed`);
  }

  if (!data.user.email_confirmed_at) {
    audit("auth.login_failed", {
      reason: "email-not-confirmed",
      userId: data.user.id,
      email: data.user.email,
    });
    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/login?error=email-not-confirmed`);
  }

  const emailDomain = data.user.email.split("@")[1];
  if (emailDomain !== "majasportswear.com") {
    audit("auth.login_domain_rejected", {
      email: data.user.email,
      userId: data.user.id,
      domain: emailDomain,
    });
    await supabase.auth.signOut();
    return NextResponse.redirect(`${origin}/login?error=dominio-invalido`);
  }

  audit("auth.login", { userId: data.user.id, email: data.user.email });

  const cookieStore = await cookies();
  const response = NextResponse.redirect(new URL(redirectTo, origin));

  for (const { name, value } of cookieStore.getAll()) {
    response.cookies.set(name, value, {
      path: "/",
      sameSite: "lax",
      secure: true,
      maxAge: 60 * 60 * 24 * 365,
    });
  }

  return response;
}
