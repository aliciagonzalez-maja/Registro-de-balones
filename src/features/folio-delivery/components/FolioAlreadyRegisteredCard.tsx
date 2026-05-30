import type { BallDeliveryRecord } from "../types/folio.types";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { maskEmail } from "@/lib/pii";

/**
 * Props for the {@link FolioAlreadyRegisteredCard} component.
 */
interface FolioAlreadyRegisteredCardProps {
  record: BallDeliveryRecord;
}

/**
 * Card displayed when a folio has already been registered for delivery.
 * Shows a warning message and the existing delivery record details
 * including folio, customer, collaborator, store, and date.
 */
export function FolioAlreadyRegisteredCard({ record }: FolioAlreadyRegisteredCardProps) {
  const formattedDate = format(new Date(record.created_at), "dd/MM/yyyy HH:mm", { locale: es });
  const storeDisplay = record.store_name.includes("@") ? maskEmail(record.store_name) : record.store_name;

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="card-maja border-l-4 border-l-[#B91C1C] space-y-3">
        <div>
          <div>
            <h1 className="text-maja-h-md text-[#000000]">
              Pedido ya registrado
            </h1>
            <p className="text-maja-label-md text-[#6B7280] mt-1">
              Favor de NO entregar otro balón al cliente
            </p>
          </div>
        </div>
        <div className="border-t border-[#E5E7EB] pt-3 space-y-2">
          <div className="flex justify-between">
            <span className="text-maja-body-sm text-[#6B7280]">Número de pedido en línea</span>
            <span className="text-maja-body-md text-[#000000] font-medium">{record.folio}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-maja-body-sm text-[#6B7280]">Cliente</span>
            <span className="text-maja-body-md text-[#000000]">{record.customer_name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-maja-body-sm text-[#6B7280]">Colaborador</span>
            <span className="text-maja-body-md text-[#000000]">{record.collaborator_name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-maja-body-sm text-[#6B7280]">Tienda</span>
            <span className="text-maja-body-md text-[#000000]">{storeDisplay}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-maja-body-sm text-[#6B7280]">Fecha</span>
            <span className="text-maja-body-md text-[#000000]">{formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
