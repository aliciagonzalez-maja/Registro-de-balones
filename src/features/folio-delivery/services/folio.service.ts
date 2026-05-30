import { createClient } from "@utils/supabase/server";
import type { BallDeliveryRecord } from "../types/folio.types";

/**
 * Look up a folio in the database by its folio number.
 * Returns `null` when no matching row exists (PGRST116).
 */
export async function searchFolio(folio: string): Promise<BallDeliveryRecord | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("ball_delivery_records")
    .select("*")
    .eq("folio", folio)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      return null;
    }
    throw new Error("Error al buscar el folio");
  }

  return data;
}

/**
 * Insert a new ball-delivery record.
 * Throws when the folio already exists (Postgres code 23505).
 */
export async function registerFolio(
  input: Omit<BallDeliveryRecord, "id" | "created_at" | "updated_at">
): Promise<BallDeliveryRecord> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("ball_delivery_records")
    .insert({
      folio: input.folio,
      customer_name: input.customer_name,
      collaborator_name: input.collaborator_name,
      store_name: input.store_name,
    })
    .select()
    .single();

  if (error) {
    if (error.code === "23505") {
      throw new Error("Este folio ya está registrado");
    }
    throw new Error("Error al registrar la entrega");
  }

  return data;
}
