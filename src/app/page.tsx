import { createClient } from "@utils/supabase/server";
import { redirect } from "next/navigation";
import { HomePage } from "./home-page";

/**
 * Home page route handler.
 * Authenticates the user via Supabase and renders the home page
 * if signed in, otherwise redirects to `/login`.
 */
export default async function Page() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <HomePage userEmail={user.email ?? ""} />;
}
