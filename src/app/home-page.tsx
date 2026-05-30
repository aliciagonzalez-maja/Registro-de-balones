"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FolioSearchForm } from "@/features/folio-delivery/components/FolioSearchForm";
import { FolioRegistrationForm } from "@/features/folio-delivery/components/FolioRegistrationForm";
import { FolioAlreadyRegisteredCard } from "@/features/folio-delivery/components/FolioAlreadyRegisteredCard";
import { FolioSuccessCard } from "@/features/folio-delivery/components/FolioSuccessCard";
import { searchFolioAction, registerFolioAction } from "@/features/folio-delivery/actions/folio.actions";
import type { PageState, BallDeliveryRecord, FolioRegistrationInput } from "@/features/folio-delivery/types/folio.types";

/** Props for the {@link HomePage} component. */
interface HomePageProps {
  /** Email of the currently authenticated user. */
  userEmail: string;
}

/**
 * Main home page component that orchestrates the folio delivery workflow.
 *
 * Manages four page states:
 *   - `initial` / `searching` — shows the folio search form
 *   - `not_found` — shows the registration form for a new delivery
 *   - `already_registered` — shows the existing delivery record
 *   - `success` — shows a success confirmation card
 *
 * Also includes a sign-out confirmation dialog.
 */
export function HomePage({ userEmail }: HomePageProps) {
  const [pageState, setPageState] = useState<PageState>("initial");
  const [folio, setFolio] = useState<string>("");
  const [record, setRecord] = useState<BallDeliveryRecord | null>(null);
  const [registerError, setRegisterError] = useState<string | undefined>();
  const [showSignOutDialog, setShowSignOutDialog] = useState(false);

  const handleSearch = async (searchFolio: string, turnstileToken?: string) => {
    setPageState("searching");

    const formData = new FormData();
    formData.append("folio", searchFolio);
    if (turnstileToken) formData.append("cf-turnstile-response", turnstileToken);

    const result = await searchFolioAction({ record: null, folio: searchFolio }, formData);

    if (result.error) {
      toast.error(result.error);
      setPageState("initial");
      return;
    }

    setFolio(result.folio || searchFolio);

    if (result.record) {
      setRecord(result.record);
      setPageState("already_registered");
      toast.error("Este pedido ya fue registrado anteriormente");
    } else {
      setRecord(null);
      setPageState("not_found");
    }
  };

  const handleRegister = async (data: FolioRegistrationInput, turnstileToken?: string) => {
    setPageState("registering");
    setRegisterError(undefined);

    const formData = new FormData();
    formData.append("folio", data.folio);
    formData.append("customer_name", data.customer_name);
    formData.append("collaborator_name", data.collaborator_name);
    if (turnstileToken) formData.append("cf-turnstile-response", turnstileToken);

    const result = await registerFolioAction({}, formData);

    if (result.error) {
      setRegisterError(result.error);
      toast.error(result.error);
      setPageState("not_found");
      return;
    }

    const newRecord: BallDeliveryRecord = {
      id: "",
      folio: data.folio,
      customer_name: data.customer_name,
      collaborator_name: data.collaborator_name,
      store_name: userEmail,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setRecord(newRecord);
    setPageState("success");
    toast.success("Entrega registrada exitosamente");
  };

  const handleReset = () => {
    setPageState("initial");
    setFolio("");
    setRecord(null);
    setRegisterError(undefined);
  };

  const handleSignOut = () => {
    setShowSignOutDialog(true);
  };

  const confirmSignOut = () => {
    setShowSignOutDialog(false);
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/auth/signout";
    document.body.appendChild(form);
    form.submit();
  };

  const isRegistering = pageState === "registering";
  const showTitle = pageState === "initial" || pageState === "searching";

  return (
    <main className="min-h-screen px-maja-gutter py-maja-section max-w-2xl mx-auto">
      <div className="space-y-maja-lg">
        <div className="flex justify-end">
          <div className="flex items-center gap-3">
            <span className="text-maja-body-sm text-[#6B7280]">{userEmail}</span>
            <button onClick={handleSignOut} className="text-maja-body-sm text-[#6B7280] underline hover:text-[#000000] cursor-pointer">
              Cerrar sesión
            </button>
          </div>
        </div>

        <div className="text-center space-y-maja-sm">
          <img src="/LogoDesktop.svg" alt="MAJA Sportswear" className="mx-auto h-8 mb-[60px]" />
          {showTitle && (
            <>
              <h1 className="text-maja-h-md text-[#000000]">
                Validación de entrega de balón
              </h1>
              <p className="text-maja-body-lg text-[#6B7280]">
                Antes de entregar un balón de compra en línea, consulta el número de pedido.
              </p>
            </>
          )}
        </div>

        {(pageState === "initial" || pageState === "searching") && (
          <FolioSearchForm onSearch={handleSearch} isSearching={pageState === "searching"} folio={folio} />
        )}

        {pageState === "not_found" && (
          <div className="space-y-maja-md">
            <FolioRegistrationForm
              folio={folio}
              userEmail={userEmail}
              onRegister={handleRegister}
              isRegistering={isRegistering}
              error={registerError}
            />
            <div className="w-full max-w-md mx-auto">
              <button onClick={handleReset} className="btn-maja-secondary w-full">
                Nueva búsqueda
              </button>
            </div>
          </div>
        )}

        {pageState === "already_registered" && record && (
          <div className="space-y-maja-md">
            <FolioAlreadyRegisteredCard record={record} />
            <div className="w-full max-w-md mx-auto">
              <button onClick={handleReset} className="btn-maja-primary w-full">
                Nueva búsqueda
              </button>
            </div>
          </div>
        )}

        {pageState === "registering" && (
          <div className="text-center py-12">
            <p className="text-maja-body-lg text-[#6B7280]">Registrando entrega...</p>
          </div>
        )}

        {pageState === "success" && record && (
          <div className="space-y-maja-md">
            <FolioSuccessCard record={record} />
            <div className="w-full max-w-md mx-auto">
              <button onClick={handleReset} className="btn-maja-primary w-full">
                Nueva búsqueda
              </button>
            </div>
          </div>
        )}
      </div>

      {showSignOutDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-maja-md p-6 max-w-sm w-full mx-4 shadow-xl">
            <h3 className="text-maja-h-sm mb-2">Cerrar sesión</h3>
            <p className="text-maja-body-md text-[#6B7280] mb-6">
              ¿Estás seguro de que deseas cerrar sesión?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowSignOutDialog(false)}
                className="btn-maja-secondary"
              >
                Cancelar
              </button>
              <button
                onClick={confirmSignOut}
                className="btn-maja-primary"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
