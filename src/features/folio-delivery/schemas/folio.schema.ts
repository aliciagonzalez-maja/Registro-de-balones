import { z } from "zod";

/** Shared folio field – trimmed, uppercased, 1‑50 chars. */
const folioField = z
  .string()
  .min(1, "El folio es requerido")
  .max(50, "El folio no puede exceder 50 caracteres")
  .transform((v) => v.trim().toUpperCase());

/** Schema for the folio-search form. */
export const folioSearchSchema = z.object({
  folio: folioField,
});

/** Uppercase the first character of a string. */
const capitalizeFirstLetter = (v: string) =>
  v.charAt(0).toUpperCase() + v.slice(1);

/** Schema for the folio-registration form. */
export const folioRegistrationSchema = z.object({
  folio: folioField,
  customer_name: z
    .string()
    .min(1, "El nombre del cliente es requerido")
    .max(100, "El nombre no puede exceder 100 caracteres"),
  collaborator_name: z
    .string()
    .min(1, "El nombre del colaborador es requerido")
    .max(100, "El nombre no puede exceder 100 caracteres")
    .transform(capitalizeFirstLetter),
});
