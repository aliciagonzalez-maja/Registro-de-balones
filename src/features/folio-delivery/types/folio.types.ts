/** A single row from the ball_delivery_records table. */
export interface BallDeliveryRecord {
  id: string;
  folio: string;
  customer_name: string;
  collaborator_name: string;
  store_name: string;
  created_at: string;
  updated_at: string;
}

/** Payload to look up an existing folio. */
export interface FolioSearchInput {
  folio: string;
}

/** Payload to register a new folio delivery. */
export interface FolioRegistrationInput {
  folio: string;
  customer_name?: string;
  collaborator_name: string;
}

/** UI states the form can be in. */
export type PageState =
  | "initial"
  | "searching"
  | "not_found"
  | "already_registered"
  | "registering"
  | "success";
