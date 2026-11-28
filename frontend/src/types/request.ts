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

/** Detalle completo de solicitud (panel). Alinear con backend toDetail. */
export interface AdoptionRequest {
  id: string;
  trackingCode: string;
  animalId: string;
  animalName?: string;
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

/** Resumen para bandeja/listados. Alinear con backend toSummary. */
export interface RequestSummary {
  id: string;
  trackingCode: string;
  applicantName: string;
  animalId: string;
  animalName: string;
  status: RequestStatus;
  createdAt: string;
  firstResponseAt: string | null;
  overdue: boolean;
  waitingBusinessDays: number;
}

/** Respuesta pública de seguimiento. Sin datos personales. */
export interface RequestTracking {
  trackingCode: string;
  status: RequestStatus;
  animalName: string;
  createdAt: string;
  updatedAt: string;
}
