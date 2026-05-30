"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { createClient } from "@utils/supabase/client";

/**
 * Inner login component that reads search params and handles authentication.
 * Separated from the default export so `useSearchParams()` is wrapped in `<Suspense>`.
 */
function LoginContent() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";

  const handleLogin = async () => {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${location.origin}/auth/callback?redirect=${encodeURIComponent(redirectTo)}`,
      },
    });
  };

  const error = searchParams.get("error");

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-md">
        <img src="/LogoDesktop.svg" alt="MAJA Sportswear" className="mx-auto h-8" />
        <h1 className="text-maja-h-md">Acceso restringido</h1>
        <p className="text-maja-body-lg text-[#6B7280]">
          Solo personal autorizado con correo <strong>@majasportswear.com</strong>
        </p>

        {error === "dominio-invalido" && (
          <div className="p-3 rounded-maja-sm bg-[#B91C1C]/10 border border-[#B91C1C]">
            <p className="text-maja-body-sm text-[#B91C1C]">
              Solo se permite acceso con correo @majasportswear.com
            </p>
          </div>
        )}
        {error === "auth-failed" && (
          <div className="p-3 rounded-maja-sm bg-[#B91C1C]/10 border border-[#B91C1C]">
            <p className="text-maja-body-sm text-[#B91C1C]">
              Error de autenticación. Intenta de nuevo.
            </p>
          </div>
        )}
        {error === "email-not-confirmed" && (
          <div className="p-3 rounded-maja-sm bg-[#B91C1C]/10 border border-[#B91C1C]">
            <p className="text-maja-body-sm text-[#B91C1C]">
              Debes confirmar tu correo electrónico antes de acceder.
            </p>
          </div>
        )}
        {error === "rate-limited" && (
          <div className="p-3 rounded-maja-sm bg-[#B91C1C]/10 border border-[#B91C1C]">
            <p className="text-maja-body-sm text-[#B91C1C]">
              Demasiados intentos. Espera un momento e intenta de nuevo.
            </p>
          </div>
        )}

        <button onClick={handleLogin} className="btn-maja-primary">
          Iniciar sesión con Google
        </button>
      </div>
    </main>
  );
}

/**
 * Login page wrapped in `<Suspense>` to satisfy Next.js requirements
 * for `useSearchParams()` in client components.
 */
export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  );
}
