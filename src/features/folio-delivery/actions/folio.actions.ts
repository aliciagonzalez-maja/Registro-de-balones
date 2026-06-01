"use server";

import { headers } from "next/headers";
import { createClient } from "@utils/supabase/server";
import { folioRegistrationSchema, folioSearchSchema } from "../schemas/folio.schema";
import { searchFolio, registerFolio } from "../services/folio.service";
import { checkRateLimit, checkUserRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { audit } from "@/lib/audit";
import { maskEmail } from "@/lib/pii";
import type { BallDeliveryRecord } from "../types/folio.types";

/** Extract the client IP from request headers (Cloudflare / fallback). */
async function getClientIp(): Promise<string> {
  const h = await headers();
  const cfIp = h.get("cf-connecting-ip");
  if (cfIp) return cfIp;
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) {
    const ips = forwarded.split(",").map((s) => s.trim()).filter(Boolean);
    return ips.length > 0 ? ips[0] : "unknown";
  }
  return h.get("x-real-ip") || "unknown";
}

/** Resolve the currently authenticated Supabase user, or null. */
async function getUser(): Promise<{ id: string; email: string } | null> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) return null;
  return { id: user.id, email: user.email };
}

/** Check IP‑ + user‑level rate limits; audit on hit. */
async function enforceRateLimit(ip: string, userId: string | null): Promise<boolean> {
  const { allowed: ipAllowed } = checkRateLimit(ip);
  if (!ipAllowed) {
    audit("rate_limit.hit", { type: "ip", ip });
    return false;
  }
  if (userId) {
    const { allowed: userAllowed } = checkUserRateLimit(userId);
    if (!userAllowed) {
      audit("rate_limit.hit", { type: "user", userId });
      return false;
    }
  }
  return true;
}

/** Verify the Turnstile bot‑protection token from the form. */
async function verifyBotProtection(formData: FormData): Promise<boolean> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;
  if (!secretKey) return true;

  const turnstileToken = formData.get("cf-turnstile-response") as string;
  if (!turnstileToken) return false;
  const valid = await verifyTurnstile(turnstileToken);
  if (!valid) {
    audit("turnstile.failed", {});
    return false;
  }
  return true;
}

/**
 * Server action – search for an existing folio.
 * Enforces rate‑limiting and bot protection on every call.
 */
export async function searchFolioAction(
  prevState: { record?: BallDeliveryRecord | null; error?: string; folio?: string },
  formData: FormData
) {
  const ip = await getClientIp();
  const user = await getUser();

  if (!(await enforceRateLimit(ip, user?.id ?? null))) {
    return { error: "Demasiadas solicitudes. Espere un momento e intente de nuevo." };
  }

  if (!(await verifyBotProtection(formData))) {
    return { error: "Error de verificación de seguridad. Recargue la página." };
  }

  const rawFolio = formData.get("folio") as string;
  const parsed = folioSearchSchema.safeParse({ folio: rawFolio });
  if (!parsed.success) {
    return { error: "Folio inválido", folio: rawFolio ?? "" };
  }
  const folio = parsed.data.folio;

  try {
    const record = await searchFolio(folio);
    audit("folio.search", { folio, found: !!record, userId: user?.id, email: user?.email ? maskEmail(user.email) : undefined });
    return { record, folio, error: undefined };
  } catch {
    audit("folio.search", { folio, error: true, userId: user?.id });
    return { error: "Error al buscar el folio. Intente de nuevo.", folio };
  }
}

/**
 * Server action – register a new folio delivery.
 * Requires an authenticated user, validates the form data with Zod,
 * then inserts the record. Handles duplicate‑folio gracefully.
 */
export async function registerFolioAction(
  prevState: { success?: boolean; error?: string },
  formData: FormData
) {
  const ip = await getClientIp();
  const user = await getUser();

  if (!(await enforceRateLimit(ip, user?.id ?? null))) {
    return { error: "Demasiadas solicitudes. Espere un momento e intente de nuevo." };
  }

  if (!(await verifyBotProtection(formData))) {
    return { error: "Error de verificación de seguridad. Recargue la página." };
  }

  if (!user) {
    return { error: "Error de autenticación. Intente cerrar sesión y volver a iniciar." };
  }

  const rawData = {
    folio: formData.get("folio") as string,
    customer_name: formData.get("customer_name") as string,
    collaborator_name: formData.get("collaborator_name") as string,
    store_name: user.email,
  };

  const validation = folioRegistrationSchema.safeParse(rawData);

  if (!validation.success) {
    const firstError = validation.error.issues[0]?.message || "Datos inválidos";
    return { error: firstError };
  }

  try {
    await registerFolio({ ...validation.data, store_name: user.email });
    audit("folio.register", {
      folio: validation.data.folio,
      userId: user.id,
    });
    return { success: true, error: undefined };
  } catch (err) {
    const isDuplicate = err instanceof Error && err.message === "Este folio ya está registrado";
    if (isDuplicate) {
      audit("folio.register_duplicate", {
        folio: validation.data.folio,
        userId: user.id,
      });
    }
    const message = err instanceof Error ? err.message : "Error al registrar";
    return { error: message };
  }
}
