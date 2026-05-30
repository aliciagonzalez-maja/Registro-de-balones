"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { folioRegistrationSchema } from "../schemas/folio.schema";
import { TurnstileWidget } from "@/components/ui/turnstile";
import type { FolioRegistrationInput } from "../types/folio.types";

/**
 * Props for the {@link FolioRegistrationForm} component.
 */
interface FolioRegistrationFormProps {
  folio: string;
  userEmail: string;
  onRegister: (data: FolioRegistrationInput, turnstileToken?: string) => Promise<void>;
  isRegistering: boolean;
  error?: string;
}

/**
 * Form to register a ball delivery for an already-validated folio.
 * Displays read-only folio and collaborator fields, a Turnstile widget,
 * and an error display block. Used after a successful folio search.
 */
export function FolioRegistrationForm({
  folio,
  userEmail,
  onRegister,
  isRegistering,
  error,
}: FolioRegistrationFormProps) {
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FolioRegistrationInput>({
    resolver: zodResolver(folioRegistrationSchema),
    defaultValues: { folio, collaborator_name: userEmail },
  });

  const onSubmit = async (data: FolioRegistrationInput) => {
    await onRegister(data, turnstileToken);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto space-y-4">
      <h2 className="text-maja-h-sm text-[#000000]">Registrar entrega de balón</h2>
      <p className="text-maja-body-md text-[#6B7280]">
        Completa los datos para registrar la entrega del balón.
      </p>

      <div className="space-y-2">
        <label htmlFor="reg-folio" className="text-maja-label-md text-[#000000]">
          Número de pedido en línea
        </label>
        <input
          id="reg-folio"
          type="text"
          className="input-maja bg-[#FCFCFC] text-[#6B7280] cursor-not-allowed"
          readOnly
          {...register("folio")}
        />
        {errors.folio && (
          <p className="text-maja-body-sm text-[#B91C1C]">{errors.folio.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="customer_name" className="text-maja-label-md text-[#000000]">
          Nombre del cliente
        </label>
        <input
          id="customer_name"
          type="text"
          placeholder="Nombre del cliente"
          className="input-maja"
          {...register("customer_name")}
          autoFocus
        />
        {errors.customer_name && (
          <p className="text-maja-body-sm text-[#B91C1C]">{errors.customer_name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label htmlFor="collaborator_name" className="text-maja-label-md text-[#000000]">
          Colaborador (correo electrónico)
        </label>
        <input
          id="collaborator_name"
          type="text"
          className="input-maja bg-[#FCFCFC] text-[#6B7280] cursor-not-allowed"
          disabled
          {...register("collaborator_name")}
        />
        {errors.collaborator_name && (
          <p className="text-maja-body-sm text-[#B91C1C]">{errors.collaborator_name.message}</p>
        )}
      </div>

      <TurnstileWidget onVerify={setTurnstileToken} />

      {error && (
        <div className="p-3 rounded-maja-sm bg-[#B91C1C]/10 border border-[#B91C1C]">
          <p className="text-maja-body-md text-[#B91C1C]">{error}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isRegistering}
        className="btn-maja-primary w-full"
      >
        {isRegistering ? "Registrando..." : "Registrar entrega"}
      </button>
    </form>
  );
}
