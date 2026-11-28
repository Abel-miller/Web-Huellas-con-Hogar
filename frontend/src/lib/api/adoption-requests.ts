import { apiFetch, shouldUseMocks } from "./client";

export interface AdoptionRequestInput {
  animalId: string;
  applicantName: string;
  phone: string;
  email: string;
  housingType: string;
  hasOtherPets: boolean;
  petExperience: string;
  message: string;
  consentAccepted: boolean;
}

export interface AdoptionRequestResult {
  trackingCode: string;
}

export async function submitAdoptionRequest(input: AdoptionRequestInput): Promise<AdoptionRequestResult> {
  if (shouldUseMocks()) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return { trackingCode: "HCH-DEMO01" };
  }
  return apiFetch<AdoptionRequestResult>("/adoption-requests", {
    method: "POST",
    body: JSON.stringify(input),
    cache: "no-store",
  });
}

