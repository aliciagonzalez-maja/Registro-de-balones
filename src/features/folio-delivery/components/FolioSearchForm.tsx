"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { folioSearchSchema } from "../schemas/folio.schema";
import { TurnstileWidget } from "@/components/ui/turnstile";
import type { FolioSearchInput } from "../types/folio.types";

/**
 * Props for the {@link FolioSearchForm} component.
 */
interface FolioSearchFormProps {
  onSearch: (folio: string, turnstileToken?: string) => Promise<void>;
  isSearching: boolean;
  folio?: string;
}

/**
 * Form to search for an online order folio number.
 * Displays a text input, a Turnstile CAPTCHA widget, and a submit button.
 * Accepts an optional pre-filled folio value.
 */
export function FolioSearchForm({ onSearch, isSearching, folio }: FolioSearchFormProps) {
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FolioSearchInput>({
    resolver: zodResolver(folioSearchSchema),
    defaultValues: { folio: folio ?? "" },
  });

  useEffect(() => {
    if (folio) {
      setValue("folio", folio);
    }
  }, [folio, setValue]);

  const onSubmit = async (data: FolioSearchInput) => {
    await onSearch(data.folio, turnstileToken);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto space-y-4">
      <div className="space-y-2">
        <label htmlFor="folio" className="text-maja-label-md text-[#000000]">
          Número de pedido en línea
        </label>
        <input
          id="folio"
          type="text"
          placeholder="Ingresa el número de pedido"
          className={`input-maja ${isSearching ? "opacity-50 cursor-not-allowed" : ""}`}
          disabled={isSearching}
          {...register("folio")}
          autoFocus={!folio}
        />
        {errors.folio && (
          <p className="text-maja-body-sm text-[#B91C1C]">{errors.folio.message}</p>
        )}
      </div>

      <TurnstileWidget onVerify={setTurnstileToken} />

      <button
        type="submit"
        disabled={isSearching}
        className="btn-maja-primary w-full"
      >
        {isSearching ? "Validando..." : "Validar pedido"}
      </button>
    </form>
  );
}
