import type { BallDeliveryRecord } from "../types/folio.types";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { maskEmail } from "@/lib/pii";

/**
 * Props for the {@link FolioSuccessCard} component.
 */
interface FolioSuccessCardProps {
  record: BallDeliveryRecord;
}

/**
 * Card displayed after a successful ball delivery registration.
 * Shows a green checkmark indicator and the registered delivery record details
 * including folio, customer, collaborator, store, and date.
 */
export function FolioSuccessCard({ record }: FolioSuccessCardProps) {
  const formattedDate = format(new Date(record.created_at), "dd/MM/yyyy HH:mm", { locale: es });
  const storeDisplay = record.store_name.includes("@") ? maskEmail(record.store_name) : record.store_name;

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="card-maja space-y-4 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-maja-full bg-[#16A34A] text-white text-2xl">
          ✓
        </div>
        <div>
          <h3 className="text-maja-title-md text-[#000000]">
            Entrega registrada exitosamente
          </h3>
          <p className="text-maja-body-sm text-[#6B7280] mt-1">
            Se ha registrado la entrega del balón correctamente.
          </p>
        </div>
        <div className="border-t border-[#E5E7EB] pt-4 space-y-2 text-left">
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
