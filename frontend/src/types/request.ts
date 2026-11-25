export type RequestStatus =
  | "received"
  | "in_review"
  | "interview"
  | "approved"
  | "rejected"
  | "formalized";

export interface RequestNote {
  id: string;
  author: string;
  body: string;
  /** ISO 8601 */
  createdAt: string;
}

export interface StatusChange {
  from: RequestStatus | null;
  to: RequestStatus;
  by: string;
  at: string;
}

/** Forma que el panel espera de la API (/api/adoption-requests). Alinear con Dev 2. */
export interface AdoptionRequest {
  id: string;
  trackingCode: string;
  animalId: string;
  applicantName: string;
  phone: string;
  email: string;
  housingType: string;
  hasOtherPets: boolean;
  petExperience: string;
  message: string;
  consentAcceptedAt: string;
  status: RequestStatus;
  createdAt: string;
  /** Fecha de la primera respuesta del personal. Base del indicador de 3 días laborables. */
  firstResponseAt: string | null;
  notes: RequestNote[];
  history: StatusChange[];
}
